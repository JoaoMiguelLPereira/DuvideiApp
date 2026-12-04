/** No computador, o lado direito antes de escolher uma conversa. */
export default function MessagesPage() {
  return (
    <div className="grid h-full place-items-center p-8 text-center">
      <div>
        <p className="text-base font-medium text-ink-800">Suas mensagens</p>
        <p className="mt-1 text-sm text-ink-500">
          Escolha uma conversa ao lado ou comece uma pelo perfil de alguém.
        </p>
      </div>
    </div>
  );
}
