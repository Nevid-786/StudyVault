

import IndexDB, { DATABASE_VERSION } from "../config/indexdb.js";

export default class SubjectService extends IndexDB {

    static async addSubject(semester, name) {
        const subjectName = typeof name === "string" ? name.trim() : "";
        if (!subjectName) throw new TypeError("Subject name is required");

        return new Promise((resolve, reject) => {
            const req = indexedDB.open("studyVault", DATABASE_VERSION);
            req.onerror = () => reject(req.error || new Error("Unable to open the study vault"));
            req.onsuccess = () => {
                const db = req.result;
                let tx;

                try {
                    tx = db.transaction("subject", "readwrite");
                } catch (error) {
                    db.close();
                    reject(error);
                    return;
                }

                const payload = {
                    semester,
                    name: subjectName,
                    units: [],
                };
                const addRequest = tx.objectStore("subject").add(payload);
                let subjectId;

                addRequest.onsuccess = () => {
                    subjectId = addRequest.result;
                };
                addRequest.onerror = () => reject(addRequest.error || new Error("Unable to add subject"));
                tx.oncomplete = () => {
                    db.close();
                    resolve({ ...payload, id: subjectId });
                };
                tx.onerror = () => reject(tx.error || new Error("Unable to add subject"));
                tx.onabort = () => reject(tx.error || new Error("Subject creation was aborted"));
            };
        });
    }


    static async deleteSubject(subject) {
        if (!subject || typeof subject !== "object" || subject.id == null) {
            throw new TypeError("A saved subject is required");
        }

        return new Promise((resolve, reject) => {
            const req = indexedDB.open("studyVault", DATABASE_VERSION);
            req.onerror = () => reject(req.error || new Error("Unable to open the study vault"));
            req.onsuccess = () => {
                const db = req.result;
                let tx;

                try {
                    tx = db.transaction(["subject", "files"], "readwrite");
                } catch (error) {
                    db.close();
                    reject(error);
                    return;
                }

                const subjectStore = tx.objectStore("subject");
                const fileStore = tx.objectStore("files");
                const subjectRequest = subjectStore.get(subject.id);
                let deleted = false;

                subjectRequest.onsuccess = () => {
                    const storedSubject = subjectRequest.result;
                    if (!storedSubject) return;

                    const filesRequest = fileStore.getAll();
                    filesRequest.onsuccess = () => {
                        filesRequest.result
                            .filter((file) => (
                                String(file.subject ?? '') === String(storedSubject.name)
                                && String(file.semester ?? '') === String(storedSubject.semester ?? '')
                            ))
                            .forEach((file) => fileStore.delete(file.id));
                        subjectStore.delete(storedSubject.id);
                        deleted = true;
                    };
                };
                subjectRequest.onerror = () => reject(subjectRequest.error || new Error("Unable to find subject"));
                tx.oncomplete = () => {
                    db.close();
                    if (deleted) resolve(true);
                    else reject(new Error(`Subject "${subject.name}" not found`));
                };
                tx.onerror = () => {
                    const error = tx.error || new Error("Unable to delete subject and its local files");
                    db.close();
                    reject(error);
                };
                tx.onabort = () => {
                    const error = tx.error || new Error("Subject deletion was aborted");
                    db.close();
                    reject(error);
                };
            };
        });
    }

    static async deleteUnit(subjectId, unitIndex) {
        if (subjectId == null || !Number.isInteger(unitIndex) || unitIndex < 0) {
            throw new TypeError("A saved subject and unit are required");
        }

        return new Promise((resolve, reject) => {
            const req = indexedDB.open("studyVault", DATABASE_VERSION);
            req.onerror = () => reject(req.error || new Error("Unable to open the study vault"));
            req.onsuccess = () => {
                const db = req.result;
                let tx;

                try {
                    tx = db.transaction(["subject", "files"], "readwrite");
                } catch (error) {
                    db.close();
                    reject(error);
                    return;
                }

                const subjectStore = tx.objectStore("subject");
                const fileStore = tx.objectStore("files");
                const subjectRequest = subjectStore.get(subjectId);
                let deleted = false;
                let missingError = null;

                subjectRequest.onsuccess = () => {
                    const subject = subjectRequest.result;
                    const units = Array.isArray(subject?.units) ? subject.units : [];
                    const unit = units[unitIndex];
                    if (!subject) {
                        missingError = new Error("Subject not found");
                        return;
                    }
                    if (unit === undefined) {
                        missingError = new Error("Unit not found");
                        return;
                    }

                    const unitValues = typeof unit === "string"
                        ? [unit]
                        : [unit.title, unit.name, unit.number];
                    const unitKeys = new Set(unitValues
                        .filter((value) => value != null && value !== "")
                        .map(String))
                    const filesRequest = fileStore.getAll();
                    filesRequest.onsuccess = () => {
                        filesRequest.result
                            .filter((file) => {
                                const fileUnit = file.unit ?? file.path?.split("/").pop()
                                return (
                                    String(file.subject ?? "") === String(subject.name)
                                    && String(file.semester ?? "") === String(subject.semester ?? "")
                                    && unitKeys.has(String(fileUnit ?? ""))
                                )
                            })
                            .forEach((file) => fileStore.delete(file.id));
                        subjectStore.put({
                            ...subject,
                            units: units.filter((_unit, index) => index !== unitIndex),
                        });
                        deleted = true;
                    };
                };

                subjectRequest.onerror = () => reject(subjectRequest.error || new Error("Unable to find subject"));
                tx.oncomplete = () => {
                    db.close();
                    if (deleted) resolve(true);
                    else reject(missingError || new Error("Unable to delete unit"));
                };
                tx.onerror = () => {
                    const error = tx.error || new Error("Unable to delete unit and its local files");
                    db.close();
                    reject(error);
                };
                tx.onabort = () => {
                    const error = tx.error || new Error("Unit deletion was aborted");
                    db.close();
                    reject(error);
                };
            };
        });
    }

    static async addUnit(subjectname, title, number) {
        const subjectName = typeof subjectname === "string" ? subjectname.trim() : "";
        const unitTitle = typeof title === "string" ? title.trim() : "";
        if (!subjectName || !unitTitle || !Number.isFinite(number)) {
            throw new TypeError("Subject, unit title, and a valid unit number are required");
        }

        return new Promise((resolve, reject) => {
            const req = indexedDB.open("studyVault", DATABASE_VERSION);
            req.onerror = () => reject(req.error || new Error("Unable to open the study vault"));
            req.onsuccess = () => {
                const db = req.result;
                let tx;

                try {
                    tx = db.transaction("subject", "readwrite");
                } catch (error) {
                    db.close();
                    reject(error);
                    return;
                }

                const store = tx.objectStore("subject");
                const subjectRequest = store.index("by_name").get(subjectName);
                let updatedSubject = null;

                subjectRequest.onsuccess = () => {
                    const subject = subjectRequest.result;
                    if (!subject) return;

                    updatedSubject = {
                        ...subject,
                        units: [...(Array.isArray(subject.units) ? subject.units : []), {
                            title: unitTitle,
                            number,
                        }],
                    };
                    const updateRequest = store.put(updatedSubject);
                    updateRequest.onerror = () => reject(updateRequest.error || new Error("Unable to add unit"));
                };
                subjectRequest.onerror = () => reject(subjectRequest.error || new Error("Unable to find subject"));
                tx.oncomplete = () => {
                    db.close();
                    if (updatedSubject) resolve(updatedSubject);
                    else reject(new Error(`Subject "${subjectName}" not found`));
                };
                tx.onerror = () => reject(tx.error || new Error("Unable to add unit"));
                tx.onabort = () => reject(tx.error || new Error("Unit creation was aborted"));
            };
        });
    }
    static async createSubAndUnitSync(dfiles) {
        const records = (Array.isArray(dfiles) ? dfiles : [])
            .map((file) => file.appProperties)
            .filter((record) => record?.subject && record?.unit);
        const uniqueRecords = [...new Map(
            records.map((record) => [
                `${record.semester}|${record.subject}|${record.unit}`,
                record,
            ]),
        ).values()];
        const subjects = await this.getAllSubjects();

        for (const record of uniqueRecords) {
            let subject = subjects.find((item) => item.name === record.subject);
            if (!subject) {
                subject = await this.addSubject(record.semester, record.subject);
                subjects.push(subject);
            }

            const unitTitle = String(record.unit);
            const unitNumber = Number(record.unit);
            const subjectUnits = Array.isArray(subject.units) ? subject.units : [];
            if (!subjectUnits.some((unit) => unit.title === unitTitle || unit.number === unitNumber)) {
                const updatedSubject = await this.addUnit(subject.name, unitTitle, unitNumber);
                subject.units = updatedSubject.units;
            }
        }

        return subjects
    }



    static async getAllSubjects() {
        return new Promise((resolve, reject) => {
            const req = indexedDB.open("studyVault", DATABASE_VERSION);

            req.onerror = () => reject(req.error);
            req.onsuccess = () => {
                const db = req.result;
                let tx;

                try {
                    tx = db.transaction("subject", "readonly");
                } catch (error) {
                    db.close();
                    reject(error);
                    return;
                }

                const res = tx.objectStore("subject").getAll();
                res.onsuccess = () => resolve(res.result);
                res.onerror = () => reject(res.error);
                tx.oncomplete = () => db.close();
                tx.onabort = () => {
                    db.close();
                    reject(tx.error);
                };
            };
        });
    }



}