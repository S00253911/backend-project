import { model, Schema, Types } from 'mongoose';
import { IDoctor } from './doctors'; // importing the IDoctor interface
import { z } from 'zod';

const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid ID');

export const createPatientZSchema = z.object({
    firstName: z.string().min(2).max(40),
    lastName: z.string().min(2).max(40),
    age: z.number().min(0),
    eirCode: z.string().min(7).max(7),
    attendingDoctor: objectId
});

export const updatePatientZSchema = z.object({
    firstName: z.string().min(2).max(40),
    lastName: z.string().min(2).max(40),
    age: z.number().min(0),
    eirCode: z.string().min(7).max(7),
    attendingDoctor: objectId
});

export interface IPatient{ // Patient Interface
    firstName: string;
    lastName: string;
    age: Number;
    eirCode: string;
    attendingDoctor: IDoctor;
}


const patientSchema = new Schema<IPatient>(
{
    firstName: {type: String, required: true},
    lastName: {type: String, required: true},
    age: {type: Number, min: 0, required: true},
    eirCode: {type: String, required: true},
    attendingDoctor: {type: Schema.Types.ObjectId, ref: 'Doctor'}
},
{timestamps: true}
);

export const PatientModel = model<IPatient>('Patient', patientSchema);