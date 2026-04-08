import Fastify, { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import cors from '@fastify/cors';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

const fastify: FastifyInstance = Fastify({ logger: true });
const prisma = new PrismaClient();

const PORT = Number(process.env.PORT) || 3333;
const HOST = process.env.HOST || '0.0.0.0';

// Registrar CORS
await fastify.register(cors, {
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
});

// Health Check
fastify.get('/health', async (request: FastifyRequest, reply: FastifyReply) => {
  return { status: 'ok', timestamp: new Date().toISOString() };
});

// GET todas as transações
fastify.get('/transactions', async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    const transactions = await prisma.transaction.findMany({
      orderBy: { date: 'desc' },
    });
    return { success: true, data: transactions };
  } catch (error) {
    fastify.log.error(error);
    reply.status(500);
    return { success: false, message: 'Erro ao buscar transações' };
  }
});

// GET transação por ID
fastify.get<{ Params: { id: string } }>('/transactions/:id', async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    const { id } = request.params as { id: string };
    const transaction = await prisma.transaction.findUnique({
      where: { id: parseInt(id) },
    });

    if (!transaction) {
      reply.status(404);
      return { success: false, message: 'Transação não encontrada' };
    }

    return { success: true, data: transaction };
  } catch (error) {
    fastify.log.error(error);
    reply.status(500);
    return { success: false, message: 'Erro ao buscar transação' };
  }
});

// POST nova transação
interface CreateTransactionBody {
  title: string;
  amount: number | string;
  type: 'entrada' | 'saida';
  date: string;
}

fastify.post<{ Body: CreateTransactionBody }>('/transactions', async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    const { title, amount, type, date } = request.body as CreateTransactionBody;

    // Validações básicas
    if (!title || !amount || !type || !date) {
      reply.status(400);
      return { success: false, message: 'Campo obrigatório faltando' };
    }

    if (type !== 'entrada' && type !== 'saida') {
      reply.status(400);
      return { success: false, message: 'Tipo deve ser "entrada" ou "saida"' };
    }

    const transaction = await prisma.transaction.create({
      data: {
        title,
        amount: parseFloat(String(amount)),
        type,
        date: new Date(date),
      },
    });

    reply.status(201);
    return { success: true, data: transaction };
  } catch (error) {
    fastify.log.error(error);
    reply.status(500);
    return { success: false, message: 'Erro ao criar transação' };
  }
});

// PUT atualizar transação
interface UpdateTransactionBody {
  title?: string;
  amount?: number | string;
  type?: 'entrada' | 'saida';
  date?: string;
}

fastify.put<{ Params: { id: string }; Body: UpdateTransactionBody }>('/transactions/:id', async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    const { id } = request.params as { id: string };
    const { title, amount, type, date } = request.body as UpdateTransactionBody;

    // Verificar se existe
    const existing = await prisma.transaction.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existing) {
      reply.status(404);
      return { success: false, message: 'Transação não encontrada' };
    }

    const transaction = await prisma.transaction.update({
      where: { id: parseInt(id) },
      data: {
        ...(title && { title }),
        ...(amount && { amount: parseFloat(String(amount)) }),
        ...(type && { type }),
        ...(date && { date: new Date(date) }),
      },
    });

    return { success: true, data: transaction };
  } catch (error) {
    fastify.log.error(error);
    reply.status(500);
    return { success: false, message: 'Erro ao atualizar transação' };
  }
});

// DELETE transação
fastify.delete<{ Params: { id: string } }>('/transactions/:id', async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    const { id } = request.params as { id: string };

    // Verificar se existe
    const existing = await prisma.transaction.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existing) {
      reply.status(404);
      return { success: false, message: 'Transação não encontrada' };
    }

    await prisma.transaction.delete({
      where: { id: parseInt(id) },
    });

    return { success: true, message: 'Transação deletada com sucesso' };
  } catch (error) {
    fastify.log.error(error);
    reply.status(500);
    return { success: false, message: 'Erro ao deletar transação' };
  }
});

// GET resumo financeiro
fastify.get('/summary', async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    const transactions = await prisma.transaction.findMany();

    const totalEntrada = transactions
.filter((t: any) => t.type === 'entrada')
      .reduce((sum: number, t: any) => sum + t.amount, 0);
    
    const totalSaida = transactions
      .filter((t: any) => t.type === 'saida')
      .reduce((sum: number, t: any) => sum + t.amount, 0);

    const saldo = totalEntrada - totalSaida;

    return {
      success: true,
      data: {
        saldo,
        totalEntrada,
        totalSaida,
        transactionCount: transactions.length,
      },
    };
  } catch (error) {
    fastify.log.error(error);
    reply.status(500);
    return { success: false, message: 'Erro ao calcular resumo' };
  }
});

// Iniciar servidor
const start = async (): Promise<void> => {
  try {
    await fastify.listen({ port: PORT, host: HOST });
    console.log(`Servidor KOIN rodando em http://${HOST}:${PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
