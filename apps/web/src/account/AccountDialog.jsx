import { useEffect, useRef, useState } from 'react';
import { Modal } from '../shared/Modal.jsx';
import { request } from '../shared/api.js';

export function AccountDialog({ create, expired, onSession, onClose }) {
  const submitting = useRef(null);
  const [register, setRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [pending, setPending] = useState(false);
  const [problem, setProblem] = useState('');
  const [message, setMessage] = useState('');

  const title = register ? 'Crie sua conta' : 'Entre no Entrequadros';

  useEffect(() => () => submitting.current?.abort(), []);

  function switchMode(nextRegister, nextMessage = '') {
    setRegister(nextRegister);
    setProblem('');
    setMessage(nextMessage);
  }

  async function submit(event) {
    event.preventDefault();
    if (submitting.current) return;
    const body = Object.fromEntries(new FormData(event.currentTarget));

    const controller = new AbortController();
    const options = { method: 'POST', body, signal: controller.signal };
    submitting.current = controller;
    setPending(true);
    setProblem('');

    try {
      if (register) {
        await request('/auth/register', options);
        if (controller.signal.aborted) return;
        switchMode(false, 'Conta criada. Entre para continuar.');
      } else {
        const { token, user } = await request('/auth/login', options);
        if (controller.signal.aborted) return;
        onSession({ token, username: user.username });
      }
    } catch (error) {
      if (!controller.signal.aborted) setProblem(error.message);
    } finally {
      if (!controller.signal.aborted) {
        submitting.current = null;
        setPending(false);
      }
    }
  }

  return (
    <Modal title={title} pending={pending} onClose={onClose}>
      {!register && (
        <p className="form-dialog__message" role="status">
          {message || (expired ? 'Sua sessão terminou. Entre novamente para voltar ao Quartel.' :
            create ? 'Entre com sua conta para cadastrar um herói.' : 'Entre com sua conta para acessar o Quartel.')}
        </p>
      )}
      <form key={String(register)} onSubmit={submit}>
        <fieldset disabled={pending}>
          <legend className="sr-only">{title}</legend>
          <label className="field">
            <span>Nome de usuário</span>
            <input
              name="username"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoFocus
              data-dialog-focus
              required
            />
          </label>
          {register && (
            <label className="field">
              <span>E-mail</span>
              <input name="email" type="email" autoComplete="email" required />
            </label>
          )}
          <label className="field">
            <span>Senha</span>
            <input
              name="password"
              type="password"
              autoComplete={register ? 'new-password' : 'current-password'}
              minLength={register ? 4 : undefined}
              required
            />
            {register && <span className="field__hint">Use pelo menos 4 caracteres.</span>}
          </label>
          {problem && <p className="field__error" role="alert">{problem}</p>}
          <div className="form-dialog__actions">
            <button className="button button--red" type="submit">
              {pending ? 'Enviando…' : register ? 'Criar conta' : 'Entrar'}
            </button>
            <button className="text-button" type="button" onClick={() => switchMode(!register)}>
              {register ? 'Voltar para entrar' : 'Criar uma conta'}
            </button>
          </div>
        </fieldset>
        <div className="sr-only" role="status">{pending ? 'Enviando formulário.' : ''}</div>
      </form>
    </Modal>
  );
}
