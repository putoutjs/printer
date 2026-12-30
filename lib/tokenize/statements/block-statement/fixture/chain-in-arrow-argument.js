const rows = computed(() => this
    .store
    .week()
    .days
    .map((day) => {
        return toRow(day);
    }));