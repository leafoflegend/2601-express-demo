import { Router } from 'express';
import { getAllVisits, getSpecificVisit } from '../db/db.js';

const visitsRouter = Router();

visitsRouter.get('/', (request, response, next) => {
    const visits = getAllVisits();

    response.send({
        visits,
    });
});

visitsRouter.get('/:visitId', (request, response, next) => {
    const { visitId } = request.params;

    const visit = getSpecificVisit(visitId);

    if (!visit) {
        response
            .status(404)
            .send({
                message: `No visit found for ID: ${visitId}`
            });
    } else {
        response.send({ visit });
    }
});

export default visitsRouter;
