type A =
    T extends (infer U)['a']
        ? U
        : never;