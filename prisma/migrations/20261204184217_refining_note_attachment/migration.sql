-- CreateEnum
CREATE TYPE "EmailPhoneNumberTypes" AS ENUM ('WORK', 'HOME', 'OTHER');

-- CreateEnum
CREATE TYPE "Category" AS ENUM ('Other', 'Copywriting', 'Print Project', 'Web Design', 'UI Design');

-- CreateEnum
CREATE TYPE "NumberOfEmployees" AS ENUM ('1 employee', '2-9 employees', '10-49 employees', '50-249 employees', '250 or more employees');

-- CreateEnum
CREATE TYPE "Status" AS ENUM ('None', 'Cold', 'Warm', 'Hot', 'In Contract');

-- CreateEnum
CREATE TYPE "Identity" AS ENUM ('He/Him', 'She/Her', 'They/Them');

-- CreateEnum
CREATE TYPE "Stage" AS ENUM ('OPPORTUNITY', 'PROPOSAL_SENT', 'IN_NEGOTIATION', 'WON', 'LOST', 'DELAYED');

-- CreateEnum
CREATE TYPE "Color" AS ENUM ('Beige Arena', 'Crema', 'Rosa Palido', 'Rosa Pastel', 'Verde Menta', 'Verde Salvia Claro', 'Blanco Humo', 'Azul Hielo', 'Azul pastel', 'Azul Cielo Claro');

-- CreateEnum
CREATE TYPE "Sector" AS ENUM ('Communication Services', 'Consumer Discretionary', 'Consumer Staples', 'Energy', 'Financials', 'Health Care', 'Industrials', 'Information Technology', 'Materials', 'Real Estate', 'Utilities');

-- CreateEnum
CREATE TYPE "TaskType" AS ENUM ('None', 'Email', 'Demo', 'Lunch', 'Meeting', 'Follow-up', 'Thank you', 'Ship', 'Call');

-- CreateTable
CREATE TABLE "Contact" (
    "id" UUID NOT NULL,
    "identity" "Identity",
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "title" TEXT,
    "backgroundInfo" VARCHAR(150),
    "linkedinUrl" TEXT,
    "companyId" UUID,
    "accountManagerId" UUID NOT NULL,
    "hasNewsletter" BOOLEAN NOT NULL DEFAULT false,
    "status" "Status" NOT NULL DEFAULT 'None',
    "date" TIMESTAMP(3),
    "addedOn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Contact_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Task" (
    "id" UUID NOT NULL,
    "description" VARCHAR(300) NOT NULL,
    "dueDate" TIMESTAMP(3) NOT NULL,
    "type" "TaskType" NOT NULL,
    "contactId" UUID NOT NULL,

    CONSTRAINT "Task_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" UUID NOT NULL,
    "firstName" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "isAdmin" BOOLEAN NOT NULL DEFAULT false,
    "disabled" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Company" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "website" TEXT,
    "linkedinUrl" TEXT,
    "size" "NumberOfEmployees",
    "address" TEXT,
    "city" TEXT,
    "country" TEXT,
    "state" TEXT,
    "photo" TEXT,
    "description" VARCHAR(700),
    "accountManagerId" UUID NOT NULL,
    "revenue" DECIMAL(13,2),
    "zipCode" TEXT,
    "taxIdentifier" TEXT,
    "sector" "Sector",

    CONSTRAINT "Company_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Company_revenue_check" CHECK ("revenue" >= 0)
);

-- CreateTable
CREATE TABLE "Deal" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "companyId" UUID NOT NULL,
    "budget" DECIMAL(13,2) NOT NULL,
    "expectedClosingDate" TIMESTAMP(3) NOT NULL,
    "category" "Category",
    "stage" "Stage" NOT NULL DEFAULT 'OPPORTUNITY',

    CONSTRAINT "Deal_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Deal_budget_check" CHECK ("budget" >= 0)
);

-- CreateTable
CREATE TABLE "Email" (
    "id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "type" "EmailPhoneNumberTypes" NOT NULL DEFAULT 'WORK',
    "contactId" UUID NOT NULL,

    CONSTRAINT "Email_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Tag" (
    "id" UUID NOT NULL,
    "name" VARCHAR(15) NOT NULL,
    "color" "Color" NOT NULL,

    CONSTRAINT "Tag_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Note" (
    "id" UUID NOT NULL,
    "note" VARCHAR(1000) NOT NULL,
    "date" TIMESTAMP(3),
    "contactId" UUID,
    "dealId" UUID,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Note_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Note_requires_one_parent"  CHECK (
        ("contactId" IS NOT NULL AND "dealId" is Null) OR ("contactId" IS NULL AND "dealId" is NOT NULL)
    )
);

-- CreateTable
CREATE TABLE "Attachment" (
    "id" UUID NOT NULL,
    "noteId" UUID NOT NULL,
    "filename" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "storageKey" TEXT NOT NULL,

    CONSTRAINT "Attachment_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Attachment_fileSize_check" CHECK ("fileSize" > 0 AND "fileSize" <= 10485760)
);

-- CreateTable
CREATE TABLE "PhoneNumber" (
    "id" UUID NOT NULL,
    "number" TEXT NOT NULL,
    "type" "EmailPhoneNumberTypes" NOT NULL DEFAULT 'WORK',
    "contactId" UUID NOT NULL,

    CONSTRAINT "PhoneNumber_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_ContactToTag" (
    "A" UUID NOT NULL,
    "B" UUID NOT NULL,

    CONSTRAINT "_ContactToTag_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_ContactToDeal" (
    "A" UUID NOT NULL,
    "B" UUID NOT NULL,

    CONSTRAINT "_ContactToDeal_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Contact_id_key" ON "Task"("contactId");

-- CreateIndex
CREATE UNIQUE INDEX "Note_contactId_key" ON "Note"("contactId");

-- CreateIndex
CREATE UNIQUE INDEX "Attachment_noteId_key" ON "Attachment"("noteId");

-- CreateIndex
CREATE UNIQUE INDEX "Company_name_key" ON "Company"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Attachment_storageKey_key" ON "Attachment"("storageKey");

-- CreateIndex
CREATE UNIQUE INDEX "PhoneNumber_number_key" ON "PhoneNumber"("number");

-- CreateIndex
CREATE UNIQUE INDEX "Company_taxIdentifier_key" ON "Company"("taxIdentifier");

-- CreateIndex
CREATE UNIQUE INDEX "Email_email_key" ON "Email"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Tag_name_key" ON "Tag"("name");

-- CreateIndex
CREATE INDEX "_ContactToTag_B_index" ON "_ContactToTag"("B");

-- CreateIndex
CREATE INDEX "_ContactToDeal_B_index" ON "_ContactToDeal"("B");

-- AddForeignKey
ALTER TABLE "Contact" ADD CONSTRAINT "Contact_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Contact" ADD CONSTRAINT "Contact_accountManagerId_fkey" FOREIGN KEY ("accountManagerId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Task" ADD CONSTRAINT "Task_contactId_fkey" FOREIGN KEY ("contactId") REFERENCES "Contact"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Company" ADD CONSTRAINT "Company_accountManagerId_fkey" FOREIGN KEY ("accountManagerId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Deal" ADD CONSTRAINT "Deal_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Email" ADD CONSTRAINT "Email_contactId_fkey" FOREIGN KEY ("contactId") REFERENCES "Contact"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Note" ADD CONSTRAINT "Note_contactId_fkey" FOREIGN KEY ("contactId") REFERENCES "Contact"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Note" ADD CONSTRAINT "Note_dealId_fkey" FOREIGN KEY ("dealId") REFERENCES "Deal"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Attachment" ADD CONSTRAINT "Attachment_noteId_fkey" FOREIGN KEY ("noteId") REFERENCES "Note"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PhoneNumber" ADD CONSTRAINT "PhoneNumber_contactId_fkey" FOREIGN KEY ("contactId") REFERENCES "Contact"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ContactToTag" ADD CONSTRAINT "_ContactToTag_A_fkey" FOREIGN KEY ("A") REFERENCES "Contact"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ContactToTag" ADD CONSTRAINT "_ContactToTag_B_fkey" FOREIGN KEY ("B") REFERENCES "Tag"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ContactToDeal" ADD CONSTRAINT "_ContactToDeal_A_fkey" FOREIGN KEY ("A") REFERENCES "Contact"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ContactToDeal" ADD CONSTRAINT "_ContactToDeal_B_fkey" FOREIGN KEY ("B") REFERENCES "Deal"("id") ON DELETE CASCADE ON UPDATE CASCADE;
