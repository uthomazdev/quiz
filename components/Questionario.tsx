import styles from '../styles/Questionario.module.css'
import Questao from './Questao'
import Botao from './Botao'
import QuestaoModel from "../model/questao"

interface QuestionarioProps {
    questao: QuestaoModel
    ultima: boolean
    questaoRespondida: (questao: QuestaoModel) => void
    irProProximoPasso: () => void
}

export default function Questionario(props: QuestionarioProps) {

    function respostaFornecida(indice: number) {
        if(props.questao.naoRespondida) { // Caso a questao nao for respondida ainda
            props.questaoRespondida(props.questao.responderCom(indice)) // Gera um novo objeto
        }
    }

    return (
        <div className={styles.questionario}>
            {props.questao ?
                <Questao
                    valor={props.questao}
                    tempoPraResponder={15}
                    respostaFornecida={respostaFornecida}
                    tempoEsgotado={props.irProProximoPasso} />
                : false
            }

            <Botao onClick={props.irProProximoPasso}
                texto={props.ultima ? 'Finalizar' : 'Avançar'} />
        </div>
    )
}