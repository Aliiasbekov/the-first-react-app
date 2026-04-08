import './header.css'
import { useState, useRef, useEffect } from 'react'

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const menuRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenuOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <header className="header_container">
            <div className="header_arrows">
                <button onClick={() => window.history.back()} className="nav-btn">
                    <img src="/public/arrow_back.svg" alt="arrow-left"/>
                </button>
                <button onClick={() => window.history.forward()} className="nav-btn">
                    <img src="/public/arrow_forward.svg" alt="arrow-right"/>
                </button>
                <button onClick={() => window.location.reload()} className="reload-btn">
                    <img src="/public/refresh.svg" alt="reload"/>
                </button>
            </div>

            <form action="https://www.google.com/search" method="GET" target="_blank" className="header_input">
                <input type="text" name="q" placeholder={"Запрос в Google или URL"}/>
                <button type="button" className="ai-mode-button">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
                        <path d="M12.8 2c.25 2.5 1 3.5 3.5 3.75-2.5.25-3.25 1-3.5 3.75-.25-2.75-1-3.5-3.5-3.75 2.5-.25 3.25-1.25 3.5-3.75z"/>
                    </svg>
                    <span>Режим ИИ</span>
                </button>
            </form>

            <span className="hr">|</span>

            {/* Три точки + меню */}
            <div className="dots-wrapper" ref={menuRef}>
                <button className="dots-btn" onClick={() => setMenuOpen(!menuOpen)}>
                    <img src="/public/three-dots-vertical.svg" alt="dots"/>
                </button>

                {menuOpen && (
                    <div className="dropdown-menu">
                        <div className="dropdown-profile">
                            <img src="/public/person-circle.svg" alt="avatar" className="dropdown-avatar"/>
                            <div>
                                <div className="dropdown-name">No name</div>
                                <div className="dropdown-status">Вход не выполнен</div>
                            </div>
                        </div>

                        <div className="dropdown-divider"/>

                        <button className="dropdown-item">
                            <span>📄</span> Новая вкладка
                        </button>
                        <button className="dropdown-item">
                            <span>🕐</span> История
                        </button>
                        <button className="dropdown-item">
                            <span>⬇️</span> Загрузки
                        </button>
                        <button className="dropdown-item">
                            <span>⭐</span> Закладки
                        </button>

                        <div className="dropdown-divider"/>

                        <div className="dropdown-zoom">
                            <span>Масштаб</span>
                            <div className="zoom-controls">
                                <button>−</button>
                                <span>100%</span>
                                <button>+</button>
                            </div>
                        </div>

                        <div className="dropdown-divider"/>

                        <button className="dropdown-item">
                            <span>🖨️</span> Печать...
                        </button>
                        <button className="dropdown-item">
                            <span>⚙️</span> Настройки
                        </button>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Header