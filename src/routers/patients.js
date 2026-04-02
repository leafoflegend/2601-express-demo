import { Router } from 'express';
import {
    getAllPatients,
    getSpecificPatient,
    createNewPatient,
} from '../db/db.js';

const patientRouter = Router();

patientRouter.get('/', (request, response, next) => {
    const patients = getAllPatients();

    response.send({ patients });
});

patientRouter.get('/:patientId', (request, response, next) => {
    const { patientId } = request.params;

    const patient = getSpecificPatient(patientId);

    if (!patient) {
        response
            .status(404)
            .send({
                message: `No patient found for ID: ${patientId}`,
            })
    } else {
        response.send({ patient });
    }
});

patientRouter.post('/', (request, response, next) => {
    const { patient } = request.body;

    const newPatientId = createNewPatient(patient);

    if (newPatientId) {
        response.status(201).send({
            message: `New patient created. ID: ${newPatientId}`
        });
    } else {
        response.status(400).send({
            message: `Failed to create a new patient.`,
        });
    }
});

export default patientRouter;
