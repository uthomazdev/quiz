import { useEffect, useState } from 'react'
import Questionario from '../components/Questionario'
import QuestaoModel from '../model/questao'
import { useRouter } from 'next/router'

// const BASE_URL = 'http://localhost:3000/api' -> URL dev
const BASE_URL = 'https://quiz-w-next.vercel.app/api' // -> URL build

export default function Home() {
  const router = useRouter()

  const [idsDasQuestoes, setIdsDasQuestoes] = useState<number[]>([])
  const [questao, setQuestao] = useState<QuestaoModel>()
  const [respostasCertas, setRespostasCertas] = useState<number>(0)

  async function carregarIdsDasQuestoes() {
    const resp = await fetch(`${BASE_URL}/questionario`) // Espera devolver os dados para ir para proxima linha
    const idsDasQuestoes = await resp.json() 
    setIdsDasQuestoes(idsDasQuestoes) // Array de numeros
  }

  async function carregarQuestao(idQuestao: number) {
    const resp = await fetch(`${BASE_URL}/questoes/${idQuestao}`) 
    const json = await resp.json()
    const novaQuestao = QuestaoModel.criarUsandoObjeto(json) // Converte json
    setQuestao(novaQuestao) // Nova questao obtida do banco de questoes
  }

  useEffect(() => {
    carregarIdsDasQuestoes() // Vai ser chamado quando o componente for inicializado
  }, []) 

  useEffect(() => {
    idsDasQuestoes.length > 0 && carregarQuestao(idsDasQuestoes[0]) // Se tem um tamanho chama a questao 
  }, [idsDasQuestoes])

  function questaoRespondida(questaoRespondida: QuestaoModel) {
    setQuestao(questaoRespondida)
    const acertou = questaoRespondida.acertou 
    setRespostasCertas(respostasCertas + (acertou ? 1 : 0)) // Se o usuario acertou soma +1
  }

  function idProximaPergunta() {
    if(questao) {
      const proximoIndice = idsDasQuestoes.indexOf(questao.id) + 1 // Qual é o ID da questao
      return idsDasQuestoes[proximoIndice] // Devolve o ID da proxima questao ou undefined
    }
  }

  function irProProximoPasso() {
    const proximoId = idProximaPergunta() 
    proximoId ? irPraProximaQuestao(proximoId) : finalizar() // Se o ID for algo valido, retorna o ID da questao, caso contrario ir para tela de finalizacao
  }

  // === CASO TENHA UM ID VALIDO === IR PARA PROXIMA QUESTAO === //

  function irPraProximaQuestao(proximoId: number) {
    carregarQuestao(proximoId) // Avança e mostra na tela
  }

  // === CASO CONTRARIO === IR PARA TELA DE FINALIZACAO === //

  function finalizar() {
    router.push({
      pathname: "/resultado",
      query: {
        total: idsDasQuestoes.length,
        certas: respostasCertas
      }
    })
  }

  // === MOSTRAR QUESTIONARIO === //

  return questao ? (
    <Questionario
      questao={questao}
      ultima={idProximaPergunta() === undefined} // So é a ultima se for undefined
      questaoRespondida={questaoRespondida}
      irProProximoPasso={irProProximoPasso} />
  ) : false
}
