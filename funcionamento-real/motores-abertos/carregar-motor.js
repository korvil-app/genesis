// K-ONECTOR:motor:genesis — carrega o motor aberto da dona sob demanda (pesos no aparelho)
export const MOTOR={"ia": "GENESIS", "key": "genesis", "motor": "Transformers.js text-generation", "licenca": "Apache-2.0", "fonte": "huggingface/transformers.js", "uso": "criacao/prompts gerando no aparelho", "repo_dona": "genesis", "regra": "arquivo do motor SO na dona; outras IAs so comando/link K-ONECTOR, sem duplicar arquivo inteiro", "pesos": "pesos grandes baixam uma vez no aparelho dele, nao pesam no repo"};
export async function carregarMotor(){return MOTOR}
