import { useEffect, useState } from "react";

import styles from './ReposList.module.css'

const ReposList = ({ nomeUsuario }) => {
    const [repos, setRepos] = useState([]);
    const [estaCarregando, setEstaCarregando] = useState(true);
    const [erro, setErro] = useState(false)

    useEffect(() => {
        setErro(false)
        setEstaCarregando(true)
        fetch(`https://api.github.com/users/${nomeUsuario}/repos`)
        .then(res =>{
            if (res.status !== 200) {
                setErro(true)
            } else {
                return res.json();
            }
        })
        .then(resJson => {
            setTimeout(() => {
                setEstaCarregando(false)
                setRepos(resJson);
            }, 1000)
        })
    }, [nomeUsuario]);
    
    if (erro) {
        return (
            <div className="container">
                <h1>Usuário invalido ou não existente</h1>
            </div>
        )
    } else {
        return (
            <div className="container">
                {estaCarregando ?(
                    <h1>Carregando...</h1>
                ) : (
                <ul className={styles.list}>
                    {/* {repos.map(repositorio => ( */}
                    {repos.map(({ id, name, language, html_url }) => (
                        <li className={styles.listItem} key={id}>
                            <div className={styles.itemName}>
                                <b>Nome:</b>
                                {name}
                            </div>
                            <div className={styles.ItemLanguage}>
                                <b>Linguaguem:</b>
                                {language}
                            </div>
                            <a className={styles.itemLink} target="_blank" href={html_url}> Visitar no GitHub</a>
                        </li>
                    ))}
                </ul>
                )}
            </div>
        )
    }
}

export default ReposList;