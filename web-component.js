
class GuidanceHelper extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this._render();
        this._attachEventListeners();
    }

    _render() {
        this.shadowRoot.innerHTML = `
            <style>
                /* Styles from style.css will be moved here */
                :host {
                    display: block;
                    max-width: 600px;
                    width: 100%;
                    background-color: var(--container-bg, #ffffff);
                    padding: 30px;
                    border-radius: 12px;
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
                    border-top: 5px solid var(--primary-color, #4a90e2);
                }

                header {
                    text-align: center;
                    margin-bottom: 30px;
                    border-bottom: 1px solid #eee;
                    padding-bottom: 20px;
                }

                header h1 {
                    color: var(--primary-color, #4a90e2);
                    margin: 0;
                }

                header p {
                    font-size: 1.1em;
                    color: #666;
                }

                .form-group {
                    margin-bottom: 25px;
                }

                .form-group label {
                    display: block;
                    margin-bottom: 10px;
                    font-weight: 700;
                    font-size: 1.1em;
                }

                input[type="range"] {
                    -webkit-appearance: none;
                    appearance: none;
                    width: 100%;
                    height: 10px;
                    background: #e9ecef;
                    border-radius: 5px;
                    outline: none;
                    cursor: pointer;
                }

                input[type="range"]::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    width: 22px;
                    height: 22px;
                    background: var(--primary-color, #4a90e2);
                    border-radius: 50%;
                    border: 3px solid var(--container-bg, #ffffff);
                    box-shadow: 0 0 5px rgba(0,0,0,0.2);
                    transition: background 0.3s;
                }

                input[type="range"]:hover::-webkit-slider-thumb {
                    background: #3a7ac2;
                }

                .range-value {
                    display: block;
                    text-align: center;
                    margin-top: 10px;
                    font-weight: 700;
                    color: var(--primary-color, #4a90e2);
                    background-color: #e9f3ff;
                    padding: 5px;
                    border-radius: 5px;
                    width: 50px;
                    margin-right: auto;
                    margin-left: auto;
                }

                button {
                    display: block;
                    width: 100%;
                    padding: 15px;
                    background: linear-gradient(45deg, var(--primary-color, #4a90e2), var(--secondary-color, #f5a623));
                    color: white;
                    border: none;
                    border-radius: 8px;
                    font-size: 1.2em;
                    font-weight: 700;
                    cursor: pointer;
                    transition: transform 0.2s, box-shadow 0.2s;
                    box-shadow: 0 4px 10px rgba(74, 144, 226, 0.4);
                }

                button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 15px rgba(74, 144, 226, 0.5);
                }

                .result-container {
                    margin-top: 30px;
                    padding: 25px;
                    background-color: #e9f3ff;
                    border-radius: 12px;
                    text-align: center;
                    border-right: 5px solid var(--secondary-color, #f5a623);
                }

                .result-container h2 {
                    margin-top: 0;
                    color: var(--primary-color, #4a90e2);
                }

                #result-text {
                    font-size: 1.4em;
                    font-weight: 700;
                    color: var(--text-color, #333);
                }
            </style>
            <header>
                <h1>مساعد التوجيه الدراسي</h1>
                <p>اكتشف المجال الأنسب لك بناءً على مهاراتك واهتماماتك</p>
            </header>
            <main>
                <form id="quizForm">
                    <div class="form-group">
                        <label for="skills">المهارات الشخصية (0-100)</label>
                        <input type="range" id="skills" name="skills" min="0" max="100" value="50">
                        <span class="range-value">50</span>
                    </div>
                    <div class="form-group">
                        <label for="career">آفاق التوظيف (0-100)</label>
                        <input type="range" id="career" name="career" min="0" max="100" value="50">
                        <span class="range-value">50</span>
                    </div>
                    <div class="form-group">
                        <label for="interest">الاهتمام الشخصي (0-100)</label>
                        <input type="range" id="interest" name="interest" min="0" max="100" value="50">
                        <span class="range-value">50</span>
                    </div>
                    <div class="form-group">
                        <label for="creativity">الإبداع المطلوب (0-100)</label>
                        <input type="range" id="creativity" name="creativity" min="0" max="100" value="50">
                        <span class="range-value">50</span>
                    </div>
                    <button type="submit">اكتشف مجالك</button>
                </form>
                <div id="result" class="result-container" style="display: none;">
                    <h2>المجال الموصى به:</h2>
                    <p id="result-text"></p>
                </div>
            </main>
        `;
    }

    _attachEventListeners() {
        const form = this.shadowRoot.getElementById('quizForm');
        const resultDiv = this.shadowRoot.getElementById('result');
        const resultText = this.shadowRoot.getElementById('result-text');

        const ranges = this.shadowRoot.querySelectorAll('input[type="range"]');
        ranges.forEach(range => {
            const rangeValue = range.nextElementSibling;
            rangeValue.textContent = range.value;
            range.addEventListener('input', () => {
                rangeValue.textContent = range.value;
            });
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const skills = parseInt(this.shadowRoot.getElementById('skills').value);
            const career = parseInt(this.shadowRoot.getElementById('career').value);
            const interest = parseInt(this.shadowRoot.getElementById('interest').value);
            const creativity = parseInt(this.shadowRoot.getElementById('creativity').value);

            const weights = {
                literature: { skills: 0.2, career: 0.1, interest: 0.4, creativity: 0.3 },
                science: { skills: 0.4, career: 0.3, interest: 0.2, creativity: 0.1 },
                technology: { skills: 0.3, career: 0.4, interest: 0.2, creativity: 0.1 },
                art: { skills: 0.1, career: 0.1, interest: 0.4, creativity: 0.4 }
            };

            const scores = {
                literature: (skills * weights.literature.skills) + (career * weights.literature.career) + (interest * weights.literature.interest) + (creativity * weights.literature.creativity),
                science: (skills * weights.science.skills) + (career * weights.science.career) + (interest * weights.science.interest) + (creativity * weights.science.creativity),
                technology: (skills * weights.technology.skills) + (career * weights.technology.career) + (interest * weights.technology.interest) + (creativity * weights.technology.creativity),
                art: (skills * weights.art.skills) + (career * weights.art.career) + (interest * weights.art.interest) + (creativity * weights.art.creativity)
            };

            let maxScore = 0;
            let recommendedMajor = '';
            for (const major in scores) {
                if (scores[major] > maxScore) {
                    maxScore = scores[major];
                    recommendedMajor = major;
                }
            }

            const majorArabicNames = {
                literature: 'الأدب',
                science: 'العلوم',
                technology: 'التقنية',
                art: 'الفن'
            };

            resultText.textContent = majorArabicNames[recommendedMajor];
            resultDiv.style.display = 'block';
        });
    }
}

customElements.define('guidance-helper', GuidanceHelper);
