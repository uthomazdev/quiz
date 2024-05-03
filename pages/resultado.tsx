import styles from '../styles/Resultado.module.css'
import Estatistica from '../components/Estatistica'
import Botao from '../components/Botao'
import { useRouter } from 'next/router'

export default function Resultado() {
    const router = useRouter()
    const query = router.query as { q:string, total: string, certas: string}

    const total = +query.total
    const certas = +query.certas
    const percentual = Math.round((certas / total) * 100)

    return (
        <div className={styles.resultado}>
            <h1>Resultado Final</h1>
            <div className={styles.content}>
                <Estatistica 
                    texto="Perguntas"      
                    valor={total}               
                    corFundo="#808ac5"/>
                <Estatistica 
                    texto="Certas"         
                    valor={certas}              
                    corFundo="#80c58c"/>
                <Estatistica 
                    texto="Percentual"     
                    valor={`${percentual}%`}    
                    corFundo="#c58080" />
            </div>
            <Botao href="/" texto="Tentar Novamente" />
        </div>
    )
}

