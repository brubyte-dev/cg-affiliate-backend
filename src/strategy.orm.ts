import { DefaultNamingStrategy, NamingStrategyInterface } from 'typeorm';
import { snakeCase } from 'lodash';

const CUSTOM_NAME_EXCEPTIONS = [''];

export class CustomNamingStrategy
  extends DefaultNamingStrategy
  implements NamingStrategyInterface
{
  public tableName(targetName: string, userSpecifiedName: string): string {
    return userSpecifiedName ? userSpecifiedName : snakeCase(targetName);
  }

  public columnName(
    propertyName: string,
    customName: string,
    embeddedPrefixes: Array<string>,
  ): string {
    if (customName && this._isCustomNameException(customName)) {
      return customName;
    }
    return snakeCase(
      embeddedPrefixes.concat(customName ? customName : propertyName).join('_'),
    );
  }
  private _isCustomNameException(customName: string): boolean {
    return CUSTOM_NAME_EXCEPTIONS.includes(customName);
  }

  public columnNameCustomized(customName: string): string {
    return customName;
  }

  public relationName(propertyName: string): string {
    return snakeCase(propertyName);
  }
}
