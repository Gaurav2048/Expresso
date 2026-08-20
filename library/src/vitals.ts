let lastCpu = process.cpuUsage();
let lastTime = process.hrtime.bigint();

export function logUsage() {
  const mem = process.memoryUsage();
  const nowCpu = process.cpuUsage();
  const nowTime = process.hrtime.bigint();

  const cpuDiff = {
    user: nowCpu.user - lastCpu.user,
    system: nowCpu.system - lastCpu.system,
  };

  const elapsedMs = Number(nowTime - lastTime) / 1e6;

  console.log({
    memory: {
      rss: mem.rss,
      heapUsed: mem.heapUsed,
      heapTotal: mem.heapTotal,
    },
    cpu: {
      userMs: cpuDiff.user / 1000,
      systemMs: cpuDiff.system / 1000,
      elapsedMs,
    },
  });

  lastCpu = nowCpu;
  lastTime = nowTime;
}