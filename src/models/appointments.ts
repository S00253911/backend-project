import {Schema, Types, model} from 'mongoose';
import { IPatient } from './patients';
import { IDoctor } from './doctors';
import { z } from 'zod';

const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid ID');
// ZOD Validation Schema for Creating an Appointment
export const createAppointmentZSchema = z.object({
    patient: objectId,
    doctor: objectId,
    date: z.coerce.date(), // ALLOWS INPUT OF STRING VALUE FOR DATE
    time: z.string(),
    reason: z.string().min(10)

});
// ZOD Validation Schema for Updating an Appointment
export const updateAppointmentZSchema = z.object({
    patient: objectId,
    doctor: objectId,
    date: z.coerce.date(),
    time: z.string().min(1),
    reason: z.string().min(10)
});

export interface IAppointment{ // Patient Appointment Interface
    patient: Types.ObjectId;
    doctor: Types.ObjectId;
    date: Date;
    time: string;
    reason: string;
}

const appointmentSchema = new Schema<IAppointment>(
    {
        patient: {type: Schema.Types.ObjectId, ref: 'Patient'},
        doctor: {type: Schema.Types.ObjectId, ref: 'Doctor'},
        date: {type: Date, required: true},
        time: {type: String, required: true},
        reason: {type: String, required: true}
    },
    {timestamps: true}
);

export const AppointmentModel = model<IAppointment>('Appointment', appointmentSchema);