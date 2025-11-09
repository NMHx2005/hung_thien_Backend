declare module 'idna-uts46' {
    interface IdnaUts46 {
        toAscii(domain: string): string;
        toUnicode(domain: string): string;
    }

    const idna: IdnaUts46;
    export default idna;
} 