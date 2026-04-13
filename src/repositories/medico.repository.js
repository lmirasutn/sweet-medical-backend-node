class MedicoRepository {
    constructor() {
        this.nextId = 1;
        this.medicos = [];
    }

    initializeMedicoMock() {
        const medicoMock = new Medico(
            1,
            "user1",
            "123",
            "Juan",
            [],
            [],
            [],
            ["lunes"]
        );
        return medicoMock;
    }
}