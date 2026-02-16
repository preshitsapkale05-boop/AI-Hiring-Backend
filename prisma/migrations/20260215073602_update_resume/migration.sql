/*
  Warnings:

  - Added the required column `certifications` to the `Resume` table without a default value. This is not possible if the table is not empty.
  - Added the required column `expectedSalary` to the `Resume` table without a default value. This is not possible if the table is not empty.
  - Added the required column `location` to the `Resume` table without a default value. This is not possible if the table is not empty.
  - Added the required column `projects` to the `Resume` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Resume" ADD COLUMN     "certifications" TEXT NOT NULL,
ADD COLUMN     "expectedSalary" TEXT NOT NULL,
ADD COLUMN     "github" TEXT,
ADD COLUMN     "linkedin" TEXT,
ADD COLUMN     "location" TEXT NOT NULL,
ADD COLUMN     "projects" TEXT NOT NULL;
