import { useState } from "react";

const imageUrl =
    "https://static-cdn4-2.vigbo.tech/u53328/79565/blog/5151904/5000564/65418897/1000-eb6171dc1410453b1632183c1f7093e1.jpeg";

function Image() {
    const [visible, setVisible] = useState(true);
    const [width, setWidth] = useState(600);

    function increaseImage() {
        setWidth((current) => current + 50);
    }

    function decreaseImage() {
        setWidth((current) => Math.max(50, current - 50));
    }

    return (
        <section className="image-section">
            <div className="image-container">
                {visible && (
                    <a
                        href="https://kyivcity.gov.ua/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img
                            src={imageUrl}
                            alt="Вигляд міста Києва"
                            style={{ width: `${width}px` }}
                        />
                    </a>
                )}
            </div>

            <div className="image-buttons">
                <button onClick={() => {
                    setVisible(true);
                    setWidth(600);
                }}>
                    Додати зображення
                </button>

                <button onClick={increaseImage}>
                    Збільшити
                </button>

                <button onClick={decreaseImage}>
                    Зменшити
                </button>

                <button onClick={() => setVisible(false)}>
                    Видалити зображення
                </button>
            </div>
        </section>
    );
}

export default Image;
