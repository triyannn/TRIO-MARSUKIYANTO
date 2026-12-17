import path from 'node:path';
import process from 'node:process';
import 'dotenv/config';
import express, {
  type NextFunction,
  type Request,
  type Response,
} from 'express';
import {
  ComplaintStore,
  dispatchComplaintToGateway,
  validateIncomingComplaintRequest,
} from './server/complaintService.ts';

const PORT = Number(process.env.PORT) || 3000;
const store = new ComplaintStore();

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(express.json({ limit: '25mb' }));

  // Public customer complaint & auto-dispatch endpoint (pushes directly to CS WhatsApp without customer WA login)
  app.post('/api/complaints', async (req: Request, res: Response) => {
    try {
      const { record, decodedPhotos, decodedEvidencePng } =
        validateIncomingComplaintRequest(req.body);

      const delivery = await dispatchComplaintToGateway({
        record,
        images: decodedPhotos,
        evidencePng: decodedEvidencePng,
      });

      const saved = await store.saveTicketWithPhotos({
        record,
        decodedPhotos,
        decodedEvidencePng,
        delivery,
      });

      res.status(201).json({
        ok: true,
        ticketCode: saved.ticketCode,
        submittedAt: saved.submittedAt,
        photoCount: saved.photos.length,
        delivery: saved.delivery,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Gagal memproses pengajuan komplain.';
      res.status(400).json({ ok: false, error: message });
    }
  });

  // Unknown API routes return clean JSON 404
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'Endpoint API tidak ditemukan.' });
  });

  // Handle oversized body or malformed JSON cleanly
  app.use(
    (err: unknown, _req: Request, res: Response, next: NextFunction): void => {
      if (
        err &&
        typeof err === 'object' &&
        'type' in err &&
        err.type === 'entity.too.large'
      ) {
        res.status(413).json({
          ok: false,
          error: 'Total ukuran foto bukti terlalu besar (maks. 20 MB).',
        });
        return;
      }
      if (err instanceof SyntaxError) {
        res.status(400).json({ ok: false, error: 'Format payload JSON tidak valid.' });
        return;
      }
      next(err);
    }
  );

  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.use((_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Geprek Aja server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
