import { randomInt } from 'node:crypto'

export function generateOtp() {
  return String(randomInt(100000, 1000000))
}
