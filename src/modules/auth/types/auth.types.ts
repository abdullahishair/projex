export type SchemaResult =
  | {
      data: null | any;
      emailError: string | undefined;
      passwordError: string | undefined;
    }
  | { data: any; emailError: null; passwordError: null };
