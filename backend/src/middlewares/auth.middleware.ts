import { Request, Response, NextFunction } from 'express';

export interface AuthRequest extends Request {
  usuario?: any;
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  req.usuario = {
    id: "fake-id",
    nomeCompleto: "Usuário Demonstrativo",
    nomeGuerra: "Demonstrativo",
    email: "demo@pmpa.pa.gov.br",
    posto: "Visitante",
    permissao: "Administrador"
  };
  return next();
};
