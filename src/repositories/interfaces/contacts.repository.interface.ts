import type { Tag } from "../../../generated/prisma/client.js";
import type { EmailPhoneNumberTypes, Identity, Status } from "../../../generated/prisma/enums.js";
import { TagScalarFieldEnum, type Extends } from "../../../generated/prisma/internal/prismaNamespace.js";
import type { ContactModel, ContactCreateInput, ContactUpdateInput} from "../../../generated/prisma/models.js";
import type { ICursorPagination } from "./pagination.interface.js";

export interface ContactPage{
    contacts: ContactModel[];
    nextCursor: string | null;
    hasMore: boolean
}

interface IContactsFilters{
    companyId ?: string
    accountManagerId?: string
    status?: Status
    search?: string
    tags?: string[],
    sortOrder?: "asc" | "desc",
    sortBy?: "firstName" | "lastName" | "lastSeen" , 
    lastSeen?: 
    | "today" 
    | "this_week" 
    | "before_this_week"
    | "last_month"
    | "before_last_month",
    hasPendingTasks?: boolean,
}

export interface IContactQueryParameters extends ICursorPagination, IContactsFilters{
}

type excludedContactRelations = "company" | "accountManager" | "email" | "phone" | "identity" | "companyId"
type updateContactRelations = "company" | "accountManager" | "tag" | "email" | "phone"

export type createContactPayload = Omit<ContactCreateInput, excludedContactRelations> & {
    accountManagerId: string;
    companyId?: string;
    identity: Identity,
    email?: {
        email: string;
        type?: EmailPhoneNumberTypes
    }[],
    phone?: {
        number: string;
        type: EmailPhoneNumberTypes
    }[],
}

export type updateContactPayload = Omit<ContactUpdateInput, updateContactRelations> & {
    accountManagerId?: string;
    companyId?: string | null;
    tagIds?: string[],
    email?: {
        email: string;
        type?: EmailPhoneNumberTypes
    }[],
    phone?: {
        number: string;
        type: EmailPhoneNumberTypes
    }[],
}




export interface IContactsRepository{
    getAllContacts(query?: IContactQueryParameters): Promise<ContactPage>
    createContact(payload: createContactPayload): Promise<ContactModel>
    getContact(id: string) : Promise<ContactModel | null>
    updateContact(id: string, data : updateContactPayload) : Promise<ContactModel>
    deleteContact(id: string): Promise<ContactModel>
    assignTagToContact(contactId : string, tagId: string) : Promise<ContactModel>
    unassignTagFromContact(contactId : string, tagId: string) : Promise<ContactModel>
}