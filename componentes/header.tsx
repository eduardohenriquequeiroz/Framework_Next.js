import Link from "next/link";


export function Header() {
    return (
        <header className="flex px-2 py-4 bg-zinc-900 text white">
            <div className="flex items-center justify-between w-full mx-auto maxx-w-7x1">
                <div className="text-white">
                    Eduardo
                </div>
                <nav>

                    <ul className="flex text-white items-center justify-center gap-2">

                        <li>
                            <a href="/contato">Contato</a>

                        </li>

                        <   li>
                            <a href="/Descricao">Descricao</a>

                        </li>

                        <li>
                            <a href="/Atividades">Atividades</a>

                        </li>


                    </ul>
                </nav>
            </div>
        </header>
    )
}