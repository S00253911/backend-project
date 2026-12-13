import {Schema, Types, model} from 'mongoose';
import { IPatient } from './patients';
import { IDoctor } from './doctors';
import { z } from 'zod';

const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid ID');


export const createMedicalRecordZSchema = z.object({
    patient: objectId,
    doctor: objectId,
    date: z.coerce.date().max(Date.now()+2*365*24*60*60*1000).min(Date.now()),
    diagnosis: z.string().min(10).max(40),
    treatment: z.string().min(10).max(40),
    prescription: z.string().min(2).max(30)
});

export const updateMedicalRecordZSchema = z.object({
    patient: objectId,
    doctor: objectId,
    date: z.coerce.date().max(Date.now()+2*365*24*60*60*1000).min(Date.now(), "Date cannot be in the past"),
    diagnosis: z.string().min(10).max(40),
    treatment: z.string().min(10).max(40),
    prescription: z.string().min(2).max(30)
});

export interface IMedicalRecord{ // Patients Medical Record
    patient: IPatient;
    doctor: IDoctor;
    date: Date;
    diagnosis: string;
    treatment: string;
    prescription: string;
}

const medicalRecordSchema = new Schema<IMedicalRecord>(
    {
        patient: {type: Schema.Types.ObjectId, ref: 'Patient'},
        doctor: {type: Schema.Types.ObjectId, ref: 'Doctor'},
        date: {type: Date, required: true},
        diagnosis: {type: String, required: true},
        treatment: {type: String, required: true},
        prescription: {type: String, required: false}
    },
    {timestamps: true}
);

export const MedicalRecordModel = model<IMedicalRecord>('MedicalRecord', medicalRecordSchema);