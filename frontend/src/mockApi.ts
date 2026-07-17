import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';

// Configura o mock com um pequeno delay para simular a rede
const mock = new MockAdapter(axios, { delayResponse: 500 });

// --- DADOS MOCK (Simulando o Banco de Dados) ---

const unidades = [
  { id: '1', nome: 'DITEL', sigla: 'DITEL', localizacao: 'Quartel General' }
];

const equipamentos = [
  { id: '1', idRadio: 'R-01', rp: 'RP-001', numSerie: 'SN-1001', marca: 'Motorola', modelo: 'APX 900', status: 'OPERACIONAL', unidade: unidades[0] },
  { id: '2', idRadio: 'R-02', rp: 'RP-002', numSerie: 'SN-1002', marca: 'Motorola', modelo: 'APX 900', status: 'CAUTELADO', unidade: unidades[0] },
  { id: '3', idRadio: 'R-03', rp: 'RP-003', numSerie: 'SN-1003', marca: 'Tait', modelo: 'TP9400', status: 'MANUTENCAO', unidade: unidades[0] },
  { id: '4', idRadio: 'R-04', rp: 'RP-004', numSerie: 'SN-1004', marca: 'Tait', modelo: 'TP9100', status: 'EXTRAVIADO', unidade: unidades[0] },
];

const militares = [
  { id: '1', nome: 'João Silva', posto: 'SD', rg: '12345', cpf: '111.111.111-11', contato: '99999-9999', unidade: unidades[0] }
];

const cautelas = [
  { id: '1', militar: militares[0], equipamentos: [equipamentos[1]], dataRetirada: new Date().toISOString(), status: 'ATIVA' }
];

const transferencias: any[] = [];
const manutencoes: any[] = [];
const extravios: any[] = [];
const vtr: any[] = [];
const usuarios: any[] = [];
const auditoria: any[] = [];

// --- INTERCEPTADORES GET ---

// Dashboard
mock.onGet('/api/dashboard/stats').reply(200, {
  total: 4,
  operacional: 1,
  cautelado: 1,
  emManutencao: 1,
  extraviados: 1,
  cautelasVencidas: 0
});

mock.onGet('/api/dashboard/flow').reply(200, [
  { name: 'Seg', cautelas: 2 },
  { name: 'Ter', cautelas: 3 },
  { name: 'Qua', cautelas: 1 },
  { name: 'Qui', cautelas: 4 },
  { name: 'Sex', cautelas: 5 },
]);

// Listagens Base
mock.onGet(/\/api\/equipamentos.*/).reply(200, equipamentos);
mock.onGet('/api/unidades').reply(200, unidades);
mock.onGet('/api/militares').reply(200, militares);
mock.onGet('/api/cautelas').reply(200, cautelas);
mock.onGet('/api/transferencias').reply(200, transferencias);
mock.onGet('/api/manutencoes').reply(200, manutencoes);
mock.onGet('/api/extravios').reply(200, extravios);
mock.onGet('/api/vtr').reply(200, vtr);
mock.onGet('/api/usuarios').reply(200, usuarios);
mock.onGet('/api/auditoria').reply(200, auditoria);
mock.onGet(/\/api\/auth.*/).reply(200, { token: 'fake-token' });

// --- INTERCEPTADORES POST / PUT / DELETE ---
// Responde tudo com 200 OK para simular que a ação funcionou.
mock.onAny().reply((config) => {
  console.log('[MOCK API] Interceptado:', config.method?.toUpperCase(), config.url);
  return [200, { success: true, message: 'Operação simulada com sucesso no modo demonstrativo.' }];
});

export default mock;
