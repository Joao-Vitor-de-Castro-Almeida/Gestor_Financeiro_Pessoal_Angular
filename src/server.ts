import express from 'express';
import { join } from 'path';
import { AngularNodeAppEngine, writeResponseToNodeResponse, isMainModule } from '@angular/ssr/node';

const browserDistFolder = join(__dirname, '../browser');
const app = express();
const angularApp = new AngularNodeAppEngine();

app.use(express.static(browserDistFolder, { maxAge: '1y', index: false }));

app.use((req, res, next) => {
  angularApp.handle(req)
    .then(response => response ? writeResponseToNodeResponse(response, res) : next())
    .catch(next);
});

if (isMainModule(import.meta.url)) {
  const port = Number(process.env['PORT']) || 4000;
  app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
}
