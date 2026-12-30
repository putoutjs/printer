class A {
    readonly requiredCapabilities: readonly (
        | 'conn.interactiveTransactions'
        | 'db.checkConstraint'
        | 'db.defaultInInsert'
        | 'db.distinctOn'
        | 'db.forKeyShare'
        | 'db.scalarList'
    )[];
}