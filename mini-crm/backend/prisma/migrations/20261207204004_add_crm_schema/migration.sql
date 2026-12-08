-- DropIndex
DROP INDEX "Attachment_noteId_key";

-- DropIndex
DROP INDEX "Note_contactId_key";

-- DropIndex
DROP INDEX "Contact_id_key";

-- CreateIndex
CREATE INDEX "Attachment_noteId_idx" ON "Attachment"("noteId");

-- CreateIndex
CREATE INDEX "Contact_companyId_accountManagerId_idx" ON "Contact"("companyId", "accountManagerId");

-- CreateIndex
CREATE INDEX "Note_contactId_dealId_idx" ON "Note"("contactId", "dealId");

-- CreateIndex
CREATE INDEX "Task_contactId_idx" ON "Task"("contactId");
