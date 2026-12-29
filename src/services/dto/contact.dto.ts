import type { Attachment, Contact, EmailPhoneNumberTypes, Identity, Status } from "../../../generated/prisma/client.js";

export type createContactDto = {
    firstName: string,
    lastName: string,
    accountManagerId: string,

    identity: Identity
    companyId?: string,
    hasNewsletter?: boolean,
    title ?: string,
    photo ?: {
        url: string,
        publicId: string
    }
    backgroundInfo ?: string,
    linkedinUrl ?:string,
    email?: {
        email: string,
        type?: EmailPhoneNumberTypes
    }[],
    phone?: {
        number: string,
        type: EmailPhoneNumberTypes
    }[]
}

export type updateContactDto = {
    firstName?: string,
    lastName?: string,
    accountManagerId?: string,

    identity?: Identity
    companyId?: string,
    hasNewsletter: boolean,
    status ?: Status,
    title ?: string,
    photo ?: string;
    backgroundInfo ?: string,
    linkedinUrl ?:string,
    email?: {
        email: string,
        type?: EmailPhoneNumberTypes
    }[],
    phone?: {
        number: string,
        type: EmailPhoneNumberTypes
    }[],
    tagIds?: string[],
}

