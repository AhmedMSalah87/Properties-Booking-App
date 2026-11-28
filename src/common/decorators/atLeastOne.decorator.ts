import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint()
class AtLeastConstriant implements ValidatorConstraintInterface {
  validate(value: unknown, args?: ValidationArguments): boolean {
    if (!args?.object) return false; // args.object contain dto of incoming request body
    return Object.values(args.object).some(
      (value) => value !== undefined && value !== null && value !== '',
    );
  }
  defaultMessage(): string {
    return 'At least one field must be provided';
  }
}

export const AtLeastOne = (options?: ValidationOptions): ClassDecorator => {
  return (target) => {
    registerDecorator({
      propertyName: '',
      target,
      options,
      validator: AtLeastConstriant,
    });
  };
};
// this decorator check that values of fields of incoming dto not have empty values, null, undefined
// the incoming request body converted to dto instance by validation pipe to compare its field and reject
// any field that not in original predefined class dto
