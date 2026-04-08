import "./section.css"
export const Section = () => {
    return (
        <section>
            <header>
                <a href="https://mail.google.com/">
                    Почта
                </a>
                <a href="https://www.google.com/imghp?hl=ru&tab=ri&ogbl">
                    Картинки
                </a>
                <a href="https://gmail.com">
                    <img src="/public/person-circle.svg" className="avatar-of-mail" alt="person-avatar"/>
                </a>
            </header>
            <main>
                <a href="https://www.google.com">
                    <img src="/public/google.svg" alt="google"/>
                </a>
                <form action="https://www.google.com/search" method="GET" target="_blank" className="google-search">
                    <input type="text" name="q" placeholder="Введите поисковый запрос или URl"/>
                    <button type="button" onClick={() => window.open("https://www.google.com/search?q=&sourceid=chrome&ie=UTF-8&udm=50&aep=48&cud=0&qsubts=1775633766649&source=chrome.crn.obic")} className="ai-mode-button">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
                            <path d="M12.8 2c.25 2.5 1 3.5 3.5 3.75-2.5.25-3.25 1-3.5 3.75-.25-2.75-1-3.5-3.5-3.75 2.5-.25 3.25-1.25 3.5-3.75z"/>
                        </svg>
                        <span>Режим ИИ</span>
                    </button>
                </form>
            </main>
        </section>
    )
}