// Adapter
class FahrenheitSensor {
    getTemperature(): number {
        return 98.6; 
    }
}

interface CelsiusSensor {
    getCelsius(): number;
}

class TemperatureAdapter implements CelsiusSensor {
    private sensor: FahrenheitSensor;

    constructor(sensor: FahrenheitSensor) {
        this.sensor = sensor;
    }

    getCelsius(): number {
        return (this.sensor.getTemperature() - 32) * (5 / 9);
    }
}

const sensor = new FahrenheitSensor();
const adapter = new TemperatureAdapter(sensor);
console.log(adapter.getCelsius());

// Strategy
interface DiscountStrategy {
    calculate(price: number): number;
}

class NoDiscount implements DiscountStrategy {
    calculate(price: number): number {
        return price;
    }
}

class PercentDiscount implements DiscountStrategy {
    private percent: number;
    constructor(percent: number) { this.percent = percent; }

    calculate(price: number): number {
        return price * (1 - this.percent / 100);
    }
}

class FixedDiscount implements DiscountStrategy {
    private amount: number;
    constructor(amount: number) { this.amount = amount; }

    calculate(price: number): number {
        return Math.max(1, price - this.amount);
    }
}

class BulkDiscount implements DiscountStrategy {
    private threshold: number;
    private discountPercent: number;

    constructor(threshold: number, discountPercent: number) {
        this.threshold = threshold;
        this.discountPercent = discountPercent;
    }

    calculate(price: number): number {
        if (price >= this.threshold) {
            return price * (1 - this.discountPercent / 100);
        }
        return price;
    }
}

class ShoppingCart {
    private strategy: DiscountStrategy;
    private items: number[] = [];

    constructor(strategy: DiscountStrategy) {
        this.strategy = strategy;
    }

    setStrategy(strategy: DiscountStrategy): void {
        this.strategy = strategy;
    }

    addItem(price: number): void {
        this.items.push(price);
    }

    checkout(): void {
        const total = this.items.reduce((sum, p) => sum + p, 0);
        const final = this.strategy.calculate(total);
        console.log(`Итого: ${total} руб. -> После скидки: ${final} руб.`);
    }
}

const cart = new ShoppingCart(new NoDiscount());
cart.addItem(1000);
cart.addItem(2000);
cart.checkout();

cart.setStrategy(new PercentDiscount(10));
cart.checkout();

cart.setStrategy(new BulkDiscount(2500, 15));
cart.checkout();

cart.setStrategy(new FixedDiscount(300));
cart.checkout();

// Observer
interface SmartDevice {
  trigger(event: string): void;
}

class MotionSensor {
  private devices: SmartDevice[] = [];
  private location: string;

  constructor(location: string) {
    this.location = location;
  }

  addDevice(device: SmartDevice): void {
    this.devices.push(device);
  }

  removeDevice(device: SmartDevice): void {
    this.devices = this.devices.filter(d => d !== device);
  }

  detect(): void {
    const event = `движение в "${this.location}"`;
    console.log(`\nДатчик обнаружил: ${event}`);
    for (const device of this.devices) {
      device.trigger(event);
    }
  }
}

class SmartLight implements SmartDevice {
  private room: string;
  constructor(room: string) { this.room = room; }

  trigger(event: string): void {
    console.log(`Свет в "${this.room}" включён (${event})`);
  }
}

class SecurityCamera implements SmartDevice {
  trigger(event: string): void {
    console.log(`Камера начала запись: ${event}`);
  }
}

class AlarmSystem implements SmartDevice {
  private armed: boolean;
  constructor(armed: boolean) { this.armed = armed; }

  trigger(event: string): void {
    if (this.armed) {
      console.log(`Зафиксировано: ${event}`);
    } else {
      console.log(`Сигнализация отключена, событие проигнорировано`);
    }
  }
}

const msensor = new MotionSensor("коридор");

const light = new SmartLight("коридор");
const camera = new SecurityCamera();
const alarm = new AlarmSystem(true);

msensor.addDevice(light);
msensor.addDevice(camera);
msensor.addDevice(alarm);

msensor.detect();