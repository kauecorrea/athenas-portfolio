import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10)

  // Criar Usuário Admin
  const admin = await prisma.usuario.upsert({
    where: { email: 'admin@pmpa.pa.gov.br' },
    update: {},
    create: {
      email: 'admin@pmpa.pa.gov.br',
      senha: hashedPassword,
      nomeCompleto: 'Administrador do Sistema',
      nomeGuerra: 'ADMIN',
      posto: 'Maj QOPM',
      unidade: 'DITEL',
      permissao: 'Administrador'
    },
  })

  console.log('Seed: Usuário Admin criado/atualizado:', admin.email)

  // Criar uma Unidade inicial
  const unidade = await prisma.unidade.upsert({
    where: { nome: 'DITEL' },
    update: {},
    create: {
      nome: 'DITEL',
      sigla: 'DITEL',
      localizacao: 'Quartel General',
    }
  })

  console.log('Seed: Unidade inicial criada/atualizada:', unidade.nome)

  // Criar equipamentos mock
  await prisma.equipamento.createMany({
    data: [
      { idRadio: "R-01", rp: "RP-001", numSerie: "SN-1001", marca: "Motorola", modelo: "APX 900", status: "OPERACIONAL" },
      { idRadio: "R-02", rp: "RP-002", numSerie: "SN-1002", marca: "Motorola", modelo: "APX 900", status: "CAUTELADO" },
      { idRadio: "R-03", rp: "RP-003", numSerie: "SN-1003", marca: "Tait", modelo: "TP9400", status: "MANUTENCAO" },
      { idRadio: "R-04", rp: "RP-004", numSerie: "SN-1004", marca: "Tait", modelo: "TP9100", status: "EXTRAVIADO" },
      { idRadio: "R-05", rp: "RP-005", numSerie: "SN-1005", marca: "Motorola", modelo: "APX 2000", status: "OPERACIONAL" },
    ],
    skipDuplicates: true
  })
  
  console.log('Seed: Equipamentos demonstrativos criados.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
