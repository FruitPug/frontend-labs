import React, { Component } from "react";
import Image from "./Image";

class Content extends Component {
    constructor(props) {
        super(props);

        this.state = {
            element3Changed: false,
            element4Changed: false
        };
    }

    render() {
        return (
            <main className="content">
                <p>
                    Народився 15 січня у місті Київ.
                </p>

                <p
                    id="element3"
                    className={
                        this.state.element3Changed
                            ? "color-changed"
                            : ""
                    }
                    onClick={() => this.setState({
                        element3Changed: !this.state.element3Changed
                    })}
                >
                    Навчався у ліцеї, зараз навчаюся в КПІ.
                </p>

                <p
                    className={
                        this.state.element4Changed
                            ? "color-changed"
                            : ""
                    }
                    onClick={() => this.setState({
                        element4Changed: !this.state.element4Changed
                    })}
                >
                    У вільний час я люблю:
                </p>

                <ul>
                    <li>читати книги;</li>
                    <li>слухати музику;</li>
                    <li>подорожувати.</li>
                </ul>

                <h2>Улюблені книги</h2>

                <ol>
                    <li>«Гаррі Поттер» — Джоан Ролінґ;</li>
                    <li>«Маленький принц» — Антуан де Сент-Екзюпері;</li>
                    <li>«Володар перснів» — Джон Рональд Руел Толкін.</li>
                </ol>

                <h2>Улюблене місто</h2>

                <p>
                    Одне з моїх улюблених міст — Київ, столиця України.
                    Це місто з багатою історією, красивою архітектурою
                    та мальовничими краєвидами. Мені подобаються
                    Софійський собор, Андріївський узвіз і прогулянки
                    вздовж Дніпра. Київ поєднує історичні пам'ятки
                    із сучасним міським життям.
                </p>

                <Image />
            </main>
        );
    }
}

export default Content;
