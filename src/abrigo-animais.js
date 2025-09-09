class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animais = {
      "Rex": { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      "Mimi": { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      "Fofo": { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      "Zero": { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      "Bola": { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      "Bebe": { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      "Loco": { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] }
    };

    const todosBrinquedosValidos = ["RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"];

    const validarEntrada = (entrada, tipo) => {
      const itens = entrada.split(",").map(item => item.trim()).filter(item => item !== "");
      const itensUnicos = new Set(itens);
      if (itens.length !== itensUnicos.size) {
        return `${tipo} duplicado`;
      }
      if (tipo === "Brinquedo") {
        for (const item of itens) {
          if (!todosBrinquedosValidos.includes(item)) {
            return "Brinquedo inválido";
          }
        }
      } else if (tipo === "Animal") {
        for (const item of itens) {
          if (!animais[item]) {
            return "Animal inválido";
          }
        }
      }
      return null;
    };

    let erroBrinquedosPessoa1 = validarEntrada(brinquedosPessoa1, "Brinquedo");
    if (erroBrinquedosPessoa1) return { erro: erroBrinquedosPessoa1, lista: null };

    let erroBrinquedosPessoa2 = validarEntrada(brinquedosPessoa2, "Brinquedo");
    if (erroBrinquedosPessoa2) return { erro: erroBrinquedosPessoa2, lista: null };

    let erroOrdemAnimais = validarEntrada(ordemAnimais, "Animal");
    if (erroOrdemAnimais) return { erro: erroOrdemAnimais, lista: null };

    const brinquedosP1 = brinquedosPessoa1.split(",").map(b => b.trim()).filter(b => b !== "");
    const brinquedosP2 = brinquedosPessoa2.split(",").map(b => b.trim()).filter(b => b !== "");
    const ordem = ordemAnimais.split(",").map(a => a.trim()).filter(a => a !== "");

    const resultados = {};
    const animaisConsiderados = new Set();

    for (const nomeAnimal of ordem) {
      if (animaisConsiderados.has(nomeAnimal)) continue;
      animaisConsiderados.add(nomeAnimal);

      const animal = animais[nomeAnimal];
      if (!animal) continue; 

      const verificaAptidao = (brinquedosPessoa, animalBrinquedos) => {
        let idxAnimalBrinquedo = 0;
        if (animalBrinquedos.length === 0) return true;

        for (const b of brinquedosPessoa) {
          if (idxAnimalBrinquedo < animalBrinquedos.length && b === animalBrinquedos[idxAnimalBrinquedo]) {
            idxAnimalBrinquedo++;
          }
        }
        return idxAnimalBrinquedo === animalBrinquedos.length;
      };

      let p1Apto = verificaAptidao(brinquedosP1, animal.brinquedos);
      let p2Apto = verificaAptidao(brinquedosP2, animal.brinquedos);

      if (animal.tipo === "gato") {
        const p1TemTodos = animal.brinquedos.every(b => brinquedosP1.includes(b));
        const p2TemTodos = animal.brinquedos.every(b => brinquedosP2.includes(b));

        if (p1TemTodos && p2TemTodos) {
          p1Apto = false;
          p2Apto = false;
        }
      }

      if (nomeAnimal === "Loco") {
        const temCompanhia = Object.values(resultados).some(r => r !== "abrigo");
        if (temCompanhia) {
          const p1TemBrinquedoLoco = animal.brinquedos.every(b => brinquedosP1.includes(b));
          const p2TemBrinquedoLoco = animal.brinquedos.every(b => brinquedosP2.includes(b));
          p1Apto = p1TemBrinquedoLoco;
          p2Apto = p2TemBrinquedoLoco;
        } else {
            p1Apto = false;
            p2Apto = false;
        }
      }

      if (p1Apto && p2Apto) {
        resultados[nomeAnimal] = "abrigo";
      } else if (p1Apto) {
        resultados[nomeAnimal] = "pessoa 1";
      } else if (p2Apto) {
        resultados[nomeAnimal] = "pessoa 2";
      } else {
        resultados[nomeAnimal] = "abrigo";
      }
    }

    let adocoesP1 = Object.values(resultados).filter(r => r === "pessoa 1").length;
    let adocoesP2 = Object.values(resultados).filter(r => r === "pessoa 2").length;

    if (adocoesP1 > 3) {
        const animaisP1 = Object.keys(resultados).filter(animal => resultados[animal] === "pessoa 1");
        for (let i = 3; i < animaisP1.length; i++) {
            resultados[animaisP1[i]] = "abrigo";
        }
    }

    if (adocoesP2 > 3) {
        const animaisP2 = Object.keys(resultados).filter(animal => resultados[animal] === "pessoa 2");
        for (let i = 3; i < animaisP2.length; i++) {
            resultados[animaisP2[i]] = "abrigo";
        }
    }

    const resultadoFinal = Object.keys(resultados).sort().map(animalNome => {
      return `${animalNome} - ${resultados[animalNome]}`;
    });

    return { lista: resultadoFinal, erro: null };
  }

}

export { AbrigoAnimais as AbrigoAnimais };