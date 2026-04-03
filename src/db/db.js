import visits from '../routers/visits.js';

const MEDICAL_DATABASE = {
    patients: {
        1: {
            name: 'Eliot S',
            insurance: 'Anthem',
        },
    },
    visits: {
        1: {
            patient: 1,
            reason: 'Shoulder Pain',
            diagnosis: 'AC Tear',
            recommended: 'PT, Rest, NSAIDs, Ice',
        },
    },
};

const getAllPatients = () => {
    return Object
        .entries(MEDICAL_DATABASE.patients)
        .map(([id, patientObj]) => {
            return {
                id,
                ...patientObj,
            };
        });
};

const getSpecificPatient = (patientId) => {
    if (MEDICAL_DATABASE.patients[patientId]) {
        return {
            id: patientId,
            ...MEDICAL_DATABASE.patients[patientId],
        };
    }

    return null;
}

const createNewPatient = (patient) => {
    if (
        patient.name
        && patient.insurance
        && typeof patient.name === 'string'
        && typeof patient.insurance === 'string'
    ) {
        const patientIds = Object.keys(MEDICAL_DATABASE.patients);
        const lastPatientId = parseInt(patientIds[patientIds.length - 1]);
        const newPatientId = lastPatientId + 1;

        MEDICAL_DATABASE.patients[newPatientId] = {
            name: patient.name,
            insurance: patient.insurance,
        };

        return newPatientId;
    }

    return null;
};

const deletePatient = (patientId) => {
    const hasPatient = !!MEDICAL_DATABASE.patients[patientId];

    if (hasPatient) {
        delete MEDICAL_DATABASE.patients[patientId];

        return true;
    }

    return false;
};

const getAllVisits = () => {
    return Object
        .entries(MEDICAL_DATABASE.visits)
        .map(([
            id,
            {
              reason,
              diagnosis,
              recommended,
              patient: patientId,
            },
        ]) => {
            return {
                id,
                reason,
                diagnosis,
                recommended,
                patient: MEDICAL_DATABASE.patients[patientId],
            };
        });
};

const getSpecificVisit = (visitId) => {
    if (MEDICAL_DATABASE.visits[visitId]) {
        const {
            reason,
            diagnosis,
            recommended,
            patient: patientId,
        } = MEDICAL_DATABASE.visits[visitId];

        return {
            id: visitId,
            reason,
            diagnosis,
            recommended,
            patient: MEDICAL_DATABASE.patients[patientId],
        };
    }

    return null;
};

export {
    getAllPatients,
    getSpecificPatient,
    createNewPatient,
    deletePatient,
    getAllVisits,
    getSpecificVisit,
};
