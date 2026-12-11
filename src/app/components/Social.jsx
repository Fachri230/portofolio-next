
export default function Social() {

    const linkHover = "hover:underline hover:text-aksen hover:transition-colors duration-300 dark:transition-none";

    return (
        <main>
            <h2 className="text-3xl font-bold text-primary">Temukan Saya Di</h2>
            <ul className="mt-3 space-y-2">
                <li>
                    <a href="mailto:nama@gmail.com" className= {linkHover}>
                        nama@gmail.com
                    </a>
                </li>
                <li>
                    <a
                        href="https://instagram.com/usernamekamu"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkHover}
                    >
                        Instagram
                    </a>
                </li>
                <li>
                    <a
                        href="https://github.com/usernamekamu"
                        target="_blank"
                        rel="noopener noreferrer"
                        className= {linkHover}
                    >
                        GitHub
                    </a>
                </li>
                <li>
                    <a
                        href="https://linkedin.com/in/usernamekamu"
                        target="_blank"
                        rel="noopener noreferrer"
                        className= {linkHover}
                    >
                        LinkedIn
                    </a>
                </li>
            </ul>
        </main>
    );
}