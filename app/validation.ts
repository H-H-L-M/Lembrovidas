import { z } from 'zod';
const day=z.string().regex(/^$|^\d{4}-\d{2}-\d{2}$/);
const time=z.string().regex(/^$|^(?:[01]\d|2[0-3]):[0-5]\d$/);
export const workspaceSchema=z.object({
 items:z.array(z.object({id:z.string().min(1).max(200),title:z.string().min(1).max(10000),body:z.string().max(100000),kind:z.enum(['task','note']),date:day,time,duration:z.number().min(1).max(480),repeat:z.enum(['none','daily','weekly','monthly']),reminder:z.number().int().min(-1).max(10080),project:z.string(),done:z.boolean(),created:z.string(),steps:z.array(z.object({text:z.string(),done:z.boolean()})).max(1000)})).max(10000),
 projects:z.array(z.object({id:z.string(),name:z.string().min(1),color:z.string().regex(/^#[0-9a-fA-F]{6}$/),description:z.string()})).max(1000),
 messages:z.array(z.object({id:z.string(),role:z.enum(['user','assistant']),text:z.string(),created:z.string()})).max(10000),
 automations:z.array(z.object({id:z.string(),name:z.string(),type:z.enum(['rollover','plan','start']),time,days:z.array(z.number().int().min(0).max(6)),enabled:z.boolean(),lastRun:day})).max(100),
 settings:z.object({persona:z.enum(['Piloto','Parceiro','Motivador']),difficulties:z.array(z.string()),context:z.string(),memories:z.array(z.string()),sleepStart:time,sleepEnd:time,reminder:z.number().int().min(-1).max(10080),notifications:z.boolean(),theme:z.enum(['light','dark'])}),
 focusMinutes:z.number().min(0),
});
