// @ts-expect-error -- fixed in next version
import tutorialStore from 'tutorialkit:store';

export default function TerminalWriter() {
  async function onClick() {
    const terminal = tutorialStore.terminalConfig.value!.panels[0];
    
    // TODO: Use just terminal.input once ...
    terminal.terminal.input('npm run test\n');
  }

  return (
    <button
      onClick={onClick}
      className="px-4 py-1 my-3 cursor-pointer border-1 border-tk-border-primary rounded-md bg-tk-elements-primaryButton-backgroundColor text-tk-elements-primaryButton-textColor"
    >
      Run tests
    </button>
  );
}
