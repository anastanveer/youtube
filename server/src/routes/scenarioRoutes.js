import { Router } from 'express';
import { createAgencyScenario, listAgencyScenarios } from '../data/agencyScenarios.js';
import { broadcastEvent } from '../realtime/events.js';
import { writeDatabase } from '../store/database.js';

export const scenarioRouter = Router();

scenarioRouter.get('/', (_request, response) => {
  response.json(listAgencyScenarios());
});

scenarioRouter.post('/:slug', async (request, response, next) => {
  try {
    const data = createAgencyScenario(request.params.slug);
    await writeDatabase(data);
    broadcastEvent({
      type: 'scenario.loaded',
      entity: 'dashboard',
      id: request.params.slug,
    });
    response.json({
      slug: request.params.slug,
      settings: data.settings,
    });
  } catch (error) {
    next(error);
  }
});
