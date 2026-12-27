import {
  passwordSchema,
  PASSWORD_REGEX,
} from '../../../lib/validation/passwordRules';

describe('passwordSchema', () => {
  it.each([
    ['Test1234!', true],
    ['short1!', false], // < 8 chars
    ['testtest1!', false], // missing uppercase
    ['TESTTEST1!', false], // missing lowercase
    ['TestTest!!', false], // missing digit
    ['TestTest12', false], // missing special char
  ])('validates "%s" as valid=%s', (password, expectedValid) => {
    const result = passwordSchema.safeParse(password);
    expect(result.success).toBe(expectedValid);
  });
});

describe('PASSWORD_REGEX', () => {
  it('matches the documented character classes', () => {
    expect(PASSWORD_REGEX.special.test('@$!%*?&')).toBe(true);
    expect(PASSWORD_REGEX.special.test('#')).toBe(false);
  });
});
