import { Router } from 'express';
import {
    getAllPatients,
    getSpecificPatient,
    createNewPatient,
    deletePatient,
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

patientRouter.delete('/:patientId', (request, response, next) => {
    const { patientId } = request.params;

    if (patientId) {
        const patient = getSpecificPatient(patientId);

        if (patient) {
            const deleted = deletePatient(patientId);

            if (deleted) {
                response.status(204).send({
                    message: `Patient with ID: ${patientId} successfully deleted.`,
                });
            } else {
                response.status(500).send({
                    message: `Cannot delete patient with ID: ${patientId}.`,
                });
            }
        } else {
            response.status(404).send({ message: `No patient with ID: ${patientId} found.` });
        }
    } else {
        response.status(400).send({ message: 'Must include patient ID in this request.' });
    }
});

export default patientRouter;
