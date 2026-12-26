// Preload that makes any connection attempt throw, so a command that needs the network fails.
import net from 'node:net';

const blocked = () => {
  throw new Error('network access is blocked in this test');
};
net.Socket.prototype.connect = blocked;
globalThis.fetch = async () => blocked();
