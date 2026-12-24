import { handle } from '@astrojs/cloudflare/handler';
import { fetchAppleStock, recordStockCheckToD1 } from './lib/stockChecker';

export default {
  fetch(request: Request, env: any, context: any) {
    return handle(request, env, context);
  },

  scheduled(_controller: any, env: any, context: any) {
    context.waitUntil(
      (async () => {
        try {
          const result = await fetchAppleStock();
          if (env.DB) {
            await recordStockCheckToD1(env.DB, result, env.RESTOCK_WEBHOOK_URL);
          }
        } catch (err) {
          console.error('Scheduled stock check error:', err);
        }
      })()
    );
  },
};
