import User from '#models/user'
import { signupValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'
import UserTransformer from '#transformers/user_transformer'
import env from '#start/env'

export default class NewAccountController {
  async store({ request, response, serialize }: HttpContext) {
    const allowPublic = env.get('ALLOW_PUBLIC_SIGNUP', false)
    if (!allowPublic) {
      return response.forbidden({
        message: 'Public signup is disabled. Ask an administrator to create accounts.',
      })
    }

    const { fullName, email, password } = await request.validateUsing(signupValidator)

    const user = await User.create({ fullName, email, password })
    const token = await User.accessTokens.create(user)

    return serialize({
      user: UserTransformer.transform(user),
      token: token.value!.release(),
    })
  }
}
