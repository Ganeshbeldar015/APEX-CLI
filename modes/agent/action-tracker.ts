import  type{ ActionLog , ActionStatus } from './types';
import {isMutationType} from './types';

type ActionLogEntry = Omit<ActionLog, 'id' | 'timestamp' | 'userApproved'> & {
    id?: string;
    timestamp?: Date;
    userApproved?: boolean;
};

export class ActionTracker {
    private actions: ActionLog[] = [];

    log(entry: ActionLogEntry): ActionLog {
        const action: ActionLog = {
            id: entry.id || crypto.randomUUID(),
            timestamp: entry.timestamp ?? new Date(),
            type: entry.type,
            path: entry.path,
            details: { ...entry.details},
            status: entry.status,
            userApproved: entry.userApproved ?? false,
    };
        this.actions.push(action);
        return action;
    }
    getActions():readonly ActionLog[] {
        return this.actions;
    }

    getPendingMutations(): ActionLog[] {
        return this.actions.filter((a) => isMutationType(a.type) && a.status === 'pending');
    }

    updateActionStatus(id: string, status: ActionStatus, userApproved?: boolean): void {
    const a = this.actions.find((x) => x.id === id);
    if (!a) return;

    a.status = status;
    if (userApproved !== undefined) a.userApproved = userApproved;
    }
}
