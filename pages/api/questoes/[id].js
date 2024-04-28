import questoes from '../database'
export default function questoesProId(req, res) {
    const idSelecionado = +req.query.id

    const unicaQuestaoOuNada = questoes.filter(questao => questao.id === idSelecionado) // questao tem que ser extamente igual ao id solicitado

    if (unicaQuestaoOuNada.length === 1) { // se tem uma questao
        const questaoSelecionada = unicaQuestaoOuNada[0].embaralharRespostas()
        res.status(200).json(questaoSelecionada.converterParaObjeto())
    } else { // caso o id solicitado nao exista
        res.status(204).send()
    }
}