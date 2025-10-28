export enum Modalidade {
  DEZMIL_INV = 'DEZMIL_INV',
  DEZMIL = 'DEZMIL',
  MIL_INV = 'MIL_INV',
  MIL_REP = 'MIL_REP',
  MIL = 'MIL',
  CEN_INV = 'CEN_INV',
  CEN_REP = 'CEN_REP',
  CEN = 'CEN',
  DEZ_INV = 'DEZ_INV',
  DEZ_REP = 'DEZ_REP',
  GRU_COM_INV = 'GRU_COM_INV',
  GRU_COM_REP = 'GRU_COM_REP',
  DUQ_GRU_REP = 'DUQ_GRU_REP',
  DUQ_GRU_SIM = 'DUQ_GRU_SIM',
  DUQ_DEZ_REP = 'DUQ_DEZ_REP',
  DUQ_DEZ_SIM = 'DUQ_DEZ_SIM',
  TER_DEZ_REP = 'TER_DEZ_REP',
  TER_DEZ_SIM = 'TER_DEZ_SIM',
  TER_GRU_REP = 'TER_GRU_REP',
  TER_GRU_SIM = 'TER_GRU_SIM'
}

interface DigitStruct {
  digit: string;
  inUse: boolean;
}

interface ModalidadeConfig {
  digitGroupSize: number;
  totalGroups: number;
}

function getModalidadeConfig(modalidade: Modalidade): ModalidadeConfig {
  switch (modalidade) {
    case Modalidade.DEZMIL_INV:
    case Modalidade.DEZMIL:
      return { digitGroupSize: 1, totalGroups: 5 };
    
    case Modalidade.MIL_INV:
    case Modalidade.MIL_REP:
    case Modalidade.MIL:
      return { digitGroupSize: 1, totalGroups: 4 };
    
    case Modalidade.CEN_INV:
    case Modalidade.CEN_REP:
    case Modalidade.CEN:
      return { digitGroupSize: 1, totalGroups: 3 };
    
    case Modalidade.DEZ_INV:
    case Modalidade.DEZ_REP:
      return { digitGroupSize: 1, totalGroups: 2 };
    
    case Modalidade.GRU_COM_INV:
    case Modalidade.GRU_COM_REP:
    case Modalidade.DUQ_GRU_REP:
    case Modalidade.DUQ_GRU_SIM:
    case Modalidade.DUQ_DEZ_REP:
    case Modalidade.DUQ_DEZ_SIM:
      return { digitGroupSize: 2, totalGroups: 2 };
    
    case Modalidade.TER_DEZ_REP:
    case Modalidade.TER_DEZ_SIM:
    case Modalidade.TER_GRU_REP:
    case Modalidade.TER_GRU_SIM:
      return { digitGroupSize: 2, totalGroups: 3 };
    
    default:
      throw new Error('Modalidade não reconhecida');
  }
}

function extractDigitGroups(numero: string, groupSize: number): DigitStruct[] {
  const digits: string[] = numero.replace(/\D/g, '').split('');
  const groups: DigitStruct[] = [];
  
  for (let i = 0; i < digits.length; i += groupSize) {
    const group = digits.slice(i, i + groupSize).join('');
    if (group.length === groupSize) {
      groups.push({ digit: group, inUse: false });
    }
  }
  
  return groups;
}

function generatePermutations(
  digitArray: DigitStruct[],
  totalGroups: number,
  current: string[] = [],
  result: string[] = []
): string[] {
  if (current.length === totalGroups) {
    result.push(current.join(''));
    return result;
  }
  
  for (let i = 0; i < digitArray.length; i++) {
    if (!digitArray[i].inUse) {
      digitArray[i].inUse = true;
      current.push(digitArray[i].digit);
      
      generatePermutations(digitArray, totalGroups, current, result);
      
      current.pop();
      digitArray[i].inUse = false;
    }
  }
  
  return result;
}

function addDig(
  digit: string,
  modalidade: Modalidade,
  result: string[],
  checkDuplicates: boolean
): boolean {
  // Lógica adicional de validação pode ser implementada aqui
  // Por enquanto, apenas adiciona se não for duplicado (quando checkDuplicates = true)
  
  if (checkDuplicates && result.includes(digit)) {
    return true; // Já existe
  }
  
  result.push(digit);
  return false;
}

export function getInversoes(
  numero: string,
  modalidade: Modalidade,
  checkDuplicates: boolean = false
): string[] {
  const config = getModalidadeConfig(modalidade);
  const digitArray = extractDigitGroups(numero, config.digitGroupSize);
  
  if (digitArray.length < config.totalGroups) {
    throw new Error(
      `Número insuficiente de dígitos. Necessário: ${config.totalGroups * config.digitGroupSize}, fornecido: ${digitArray.length * config.digitGroupSize}`
    );
  }
  
  const permutations = generatePermutations(digitArray, config.totalGroups);
  const result: string[] = [];
  
  for (const perm of permutations) {
    addDig(perm, modalidade, result, checkDuplicates);
  }
  
  return result;
}

// Exemplo de uso:
/*
const numero = "12345";
const inversoes = getInversoes(numero, Modalidade.MIL, true);
console.log(`Total de inversões: ${inversoes.length}`);
console.log(inversoes);
*/