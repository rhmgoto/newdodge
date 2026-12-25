// 画像素材は足元を原点として描画する。読み込み前は従来の図形描画を使う。
const PLAYER_MODEL = {
  left: {
    suit: "#0057ff"
  },
  right: {
    suit: "#f01818"
  },
  skin: "#ffd1a3",
  skinShade: "#e7a977",
  hair: "#f2c14e",
  visor: "#222a34",
  sole: "#f8f8f2"
};

const DEFAULT_PLAYER_STATS = {
  power: 5,
  speed: 5,
  jump: 5,
  technique: 5,
  defense: 6,
  pass: 6
};

// ゼンマイギアーズの低HP時強化。数値調整はここへまとめる。
const ROBOT_OVERDRIVE_CONFIG = {
  hpRatio: 0.3,
  moveSpeedScale: 1.2,
  jumpScale: 1.2,
  powerScale: 1.3,
  reactionTimeScale: 0.75,
  windupTimeScale: 0.9,
  dodgeChanceScale: 1.12,
  closeDodgeBonus: 0.08,
  strongShotCatchScale: 0.35
};
const VICTORY_MARCH_CONFIG = {
  attackScale: 1.2,
  shotSpeedScale: 1.2,
  moveSpeedScale: 1.18,
  catchScale: 1.2
};
const RHYTHM_STEP_CONFIG = {
  moveSpeedScale: 1.12
};

const CHARACTER_TYPES = {
  normal: {
    maxHp: 60,
    maxStamina: 100,
    stats: { power: 6, speed: 6, jump: 6, technique: 6 },
    label: "ノーマル",
    scaleX: 1,
    scaleY: 1,
    torsoX: 1,
    torsoY: 1,
    armWidth: 1,
    legWidth: 1,
    legLength: 1
  },
  power: {
    maxHp: 60,
    maxStamina: 100,
    stats: { power: 8, speed: 4, jump: 3, technique: 4 },
    label: "デーブ",
    scaleX: 1.16,
    scaleY: 1.14,
    torsoX: 1.2,
    torsoY: 1.08,
    armWidth: 2,
    legWidth: 2,
    legLength: 1
  },
  speed: {
    maxHp: 60,
    maxStamina: 100,
    stats: { power: 6, speed: 5, jump: 8, technique: 6 },
    label: "のっぽ",
    scaleX: 0.86,
    scaleY: 1.1,
    torsoX: 0.82,
    torsoY: 0.78,
    armWidth: 1,
    legWidth: 1,
    legLength: 1.2
  },
  jump: {
    maxHp: 60,
    maxStamina: 100,
    stats: { power: 5, speed: 8, jump: 6, technique: 7 },
    label: "ちび",
    scaleX: 0.9,
    scaleY: 0.88,
    torsoX: 0.88,
    torsoY: 1.11,
    armWidth: 1,
    legWidth: 1,
    legLength: 1.04
  },
  mage: {
    maxHp: 60,
    maxStamina: 100,
    stats: { power: 4, speed: 6, jump: 6, technique: 5 },
    label: "メイジ",
    scaleX: 0.94,
    scaleY: 1,
    headScale: 0.9,
    torsoX: 0.72,
    torsoY: 0.76,
    armWidth: 0.9,
    legWidth: 0.85,
    legLength: 0.76,
    mage: true
  },
  alien: {
    maxHp: 55,
    maxStamina: 110,
    stats: { power: 5, speed: 6, jump: 9, technique: 9 },
    label: "Alien",
    scaleX: 1,
    scaleY: 1,
    torsoX: 1,
    torsoY: 1,
    armWidth: 1,
    legWidth: 1,
    legLength: 1,
    alien: true
  },
  demon: {
    maxHp: 400,
    maxStamina: 200,
    stats: { power: 13, speed: 13, jump: 13, technique: 13 },
    label: "Arkma",
    scaleX: 1.13,
    scaleY: 1.12,
    torsoX: 1.22,
    torsoY: 1.1,
    armWidth: 1.6,
    legWidth: 1.25,
    legLength: 1.06,
    demon: true
  },
  vampire: {
    maxHp: 180,
    maxStamina: 150,
    stats: { power: 8, speed: 11, jump: 9, technique: 12 },
    label: "Vampire",
    scaleX: 0.92,
    scaleY: 1.22,
    headScale: 0.86,
    torsoX: 0.82,
    torsoY: 1.02,
    armWidth: 0.9,
    legWidth: 0.9,
    legLength: 1.34,
    vampire: true
  },
  witch: {
    maxHp: 160,
    maxStamina: 150,
    stats: { power: 8, speed: 10, jump: 9, technique: 13 },
    label: "Witch",
    scaleX: 0.88,
    scaleY: 1.06,
    headScale: 0.9,
    torsoX: 0.76,
    torsoY: 1.02,
    armWidth: 0.82,
    legWidth: 0.78,
    legLength: 1.02,
    witch: true
  },
  shieldDevil: {
    maxHp: 230,
    maxStamina: 150,
    stats: { power: 8, speed: 12, jump: 8, technique: 11 },
    label: "Shield Devil",
    scaleX: 0.82,
    scaleY: 0.82,
    torsoX: 1.08,
    torsoY: 0.92,
    armWidth: 0.9,
    legWidth: 0.82,
    legLength: 0.82,
    shieldDevil: true
  },
  miniDevil: {
    maxHp: 130,
    maxStamina: 135,
    stats: { power: 7, speed: 13, jump: 13, technique: 12 },
    label: "Mini Devil",
    scaleX: 0.78,
    scaleY: 0.76,
    torsoX: 0.96,
    torsoY: 0.82,
    armWidth: 0.82,
    legWidth: 0.78,
    legLength: 0.72,
    miniDevil: true
  },
  lavaGolem: {
    maxHp: 280,
    maxStamina: 150,
    stats: { power: 16, speed: 5, jump: 4, technique: 7 },
    label: "Lava Golem",
    scaleX: 1.18,
    scaleY: 1.08,
    torsoX: 1.5,
    torsoY: 1.08,
    armWidth: 1.75,
    legWidth: 1.38,
    legLength: 0.82,
    lavaGolem: true
  }
};

class Player {
  constructor(options) {
    this.id = options.id;
    this.name = options.name;
    this.team = options.team;
    this.role = options.role || "inner";
    this.zone = options.zone || "inner";
    this.x = options.x;
    this.y = options.y;
    this.homeX = options.x;
    this.homeY = options.y;
    this.radius = options.radius || 37;
    this.characterType = options.characterType || "normal";
    const typeDefinition = CHARACTER_TYPES[this.characterType] || CHARACTER_TYPES.normal;
    this.stats = this.createStats(options.stats || typeDefinition.stats);
    this.maxHp = options.maxHp ?? typeDefinition.maxHp ?? 100;
    this.hp = this.maxHp;
    this.baseSpeed = options.speed || 230;
    this.speed = this.baseSpeed * this.getStatScale("speed", 0.045);
    this.baseThrowPower = options.throwPower || 20;
    this.throwPower = this.baseThrowPower * this.getStatScale("power", 0.07);
    this.uniformColor = options.uniformColor;
    this.pantsColor = options.pantsColor || this.uniformColor;
    this.uniformEmblem = options.uniformEmblem || null;
    this.isCaptain = Boolean(options.captain);
    this.trimColor = options.trimColor || "#ffffff";
    this.faceColor = options.faceColor || "#ffd4a3";
    this.hairColor = options.hairColor || "#3d2a1f";
    this.eyeColor = options.eyeColor || PLAYER_MODEL.visor;
    this.cpuProfile = options.cpuProfile || null;
    this.cpuControlled = Boolean(options.cpuControlled);
    this.specialShotType = options.specialShotType || null;
    this.slowTimer = 0;
    this.slowScale = 1;
    this.victoryMarchTimer = 0;
    this.rhythmStepTimer = 0;
    this.rhythmStepCooldownTimer = 1 + Math.random() * 1.8;
    this.grandHealCooldownTimer = 0;
    this.grandHealUsesRemaining = this.specialShotType === "grandHeal" ? 3 : null;
    this.clockStopAnticipation = false;
    this.hasBall = false;
    this.facing = this.team === "left" ? 1 : -1;
    this.visualDirection = this.team === "left" ? "right" : "left";
    this.robotBodyDirection = this.visualDirection;
    this.robotHeadDirection = this.visualDirection;
    this.robotVisualTurnTimer = 0;
    this.robotCatchMissTimer = 0;
    this.robotDodgeDirection = this.facing;
    this.turnTimer = 0;
    this.pendingVisualDirection = null;
    this.isDamaged = false;
    this.invincibleTime = 0;
    this.hitRecoveryTimer = 0;
    this.state = "idle";
    this.vx = 0;
    this.vy = 0;
    this.knockbackX = 0;
    this.knockbackY = 0;
    this.catchTimer = 0;
    this.catchSuccessTimer = 0;
    this.stunTimer = 0;
    this.throwTimer = 0;
    this.throwPhase = "none";
    this.throwKind = "none";
    this.throwLockTimer = 0;
    this.counterReadyTimer = 0;
    this.counterWindowTimer = 0;
    this.counterAutoTimer = 0;
    this.counterSourceDamage = 0;
    this.counterTarget = null;
    this.counterVisualIntensity = 0;
    this.counterChainCount = 0;
    this.counterThrowTimer = 0;
    this.counterThrowIntensity = 0;
    this.dodgeTimer = 0;
    this.dodgeCooldownTimer = 0;
    this.pickupLockTimer = 0;
    this.dodgeType = "none";
    this.downTimer = 0;
    this.leaveTimer = 0;
    this.jumpZ = 0;
    this.jumpVelocity = 0;
    this.isDashing = false;
    this.runupTime = 0;
    this.runupDirX = this.facing;
    this.runupDirY = 0;
    this.aerialPassCatchTimer = 0;
    this.quickShotReadyTimer = 0;
    this.passChainBlockTimer = 0;
    this.postPassAction = null;
    this.shieldAlertTimer = 0;
    this.shieldGuardTimer = 0;
    this.moonBarrierTimer = 0;
    this.moonBarrierCooldownTimer = 0;
    this.witchWarpTimer = 0;
    this.reflectChantTimer = 0;
    this.reflectShieldTimer = 0;
    this.reflectCooldownTimer = 0;
    this.arcanaAnticipation = false;
    this.maxStamina = options.maxStamina ?? typeDefinition.maxStamina ?? 100;
    this.stamina = this.maxStamina;
    this.staminaRecoveryDelay = 0;
    this.defeated = false;
  }

  createStats(stats = {}) {
    return {
      power: this.clampStat(stats.power ?? DEFAULT_PLAYER_STATS.power),
      speed: this.clampStat(stats.speed ?? DEFAULT_PLAYER_STATS.speed),
      jump: this.clampStat(stats.jump ?? DEFAULT_PLAYER_STATS.jump),
      technique: this.clampStat(stats.technique ?? DEFAULT_PLAYER_STATS.technique),
      defense: this.clampStat(stats.defense ?? DEFAULT_PLAYER_STATS.defense),
      pass: this.clampStat(stats.pass ?? DEFAULT_PLAYER_STATS.pass)
    };
  }

  clampStat(value) {
    return Math.max(1, Math.min(20, Number(value) || 5));
  }

  getStatScale(name, step) {
    return 1 + (this.stats[name] - 5) * step;
  }

  getDefenseDamageScale() {
    return Math.max(0.35, Math.min(1.75, 1 - (this.stats.defense - 6) * 0.025));
  }

  getPassSpeedScale() {
    return Math.max(0.65, Math.min(1.75, 1 + (this.stats.pass - 6) * 0.05));
  }

  setPostPassAction(type = "shoot", duration = 2.2, options = {}) {
    const expiresAt = Date.now() + Math.max(0.1, duration) * 1000;
    this.postPassAction = {
      type,
      expiresAt,
      aerial: Boolean(options.aerial),
      source: options.source || "pass"
    };
  }

  getPostPassAction() {
    if (!this.postPassAction) return null;
    if (Date.now() >= this.postPassAction.expiresAt) {
      this.clearPostPassAction();
      return null;
    }
    return this.postPassAction;
  }

  clearPostPassAction() {
    this.postPassAction = null;
  }

  update(delta, controls, area, config) {
    const allowRingOut = Boolean(area?.allowRingOut);
    const airborneBeforeMove = this.jumpZ > 0 || this.jumpVelocity > 0;
    const startedInsideArea = this.isInsideArea(area);
    const catchTimerBeforeUpdate = this.catchTimer;
    this.invincibleTime = Math.max(0, this.invincibleTime - delta);
    this.hitRecoveryTimer = Math.max(0, this.hitRecoveryTimer - delta);
    this.catchTimer = Math.max(0, this.catchTimer - delta);
    this.catchSuccessTimer = Math.max(0, this.catchSuccessTimer - delta);
    if (
      !this.cpuControlled &&
      catchTimerBeforeUpdate > 0 &&
      this.catchTimer <= 0 &&
      this.catchSuccessTimer <= 0 &&
      !this.hasBall
    ) {
      this.hitRecoveryTimer = Math.max(this.hitRecoveryTimer, config.catchWhiffRecovery || 0);
    }
    this.slowTimer = Math.max(0, this.slowTimer - delta);
    this.victoryMarchTimer = Math.max(0, this.victoryMarchTimer - delta);
    this.rhythmStepTimer = Math.max(0, this.rhythmStepTimer - delta);
    this.rhythmStepCooldownTimer = Math.max(0, this.rhythmStepCooldownTimer - delta);
    this.grandHealCooldownTimer = Math.max(0, this.grandHealCooldownTimer - delta);
    this.shieldAlertTimer = Math.max(0, this.shieldAlertTimer - delta);
    this.shieldGuardTimer = Math.max(0, this.shieldGuardTimer - delta);
    this.moonBarrierTimer = Math.max(0, this.moonBarrierTimer - delta);
    this.moonBarrierCooldownTimer = Math.max(0, this.moonBarrierCooldownTimer - delta);
    this.witchWarpTimer = Math.max(0, this.witchWarpTimer - delta);
    this.reflectChantTimer = Math.max(0, this.reflectChantTimer - delta);
    this.reflectShieldTimer = Math.max(0, this.reflectShieldTimer - delta);
    this.reflectCooldownTimer = Math.max(0, this.reflectCooldownTimer - delta);
    if (this.slowTimer <= 0) this.slowScale = 1;
    this.throwTimer = Math.max(0, this.throwTimer - delta);
    if (this.throwTimer > 0) {
      const windupScale = this.isRobotOverdrive() ? ROBOT_OVERDRIVE_CONFIG.windupTimeScale : 1;
      const releaseWindow = (this.throwKind === "shoot" ? 0.26 : 0.2) * windupScale;
      this.throwPhase = this.throwTimer > releaseWindow ? "windup" : "release";
    } else {
      this.throwPhase = "none";
      this.throwKind = "none";
    }
    this.throwLockTimer = Math.max(0, this.throwLockTimer - delta);
    this.counterReadyTimer = Math.max(0, this.counterReadyTimer - delta);
    this.counterWindowTimer = Math.max(0, this.counterWindowTimer - delta);
    this.counterAutoTimer = Math.max(0, this.counterAutoTimer - delta);
    this.counterThrowTimer = Math.max(0, this.counterThrowTimer - delta);
    if (this.counterThrowTimer <= 0) this.counterThrowIntensity = 0;
    if (!this.hasBall || this.counterWindowTimer <= 0) {
      this.clearCounterOpportunity();
    }
    this.dodgeTimer = Math.max(0, this.dodgeTimer - delta);
    this.dodgeCooldownTimer = Math.max(0, this.dodgeCooldownTimer - delta);
    this.pickupLockTimer = Math.max(0, this.pickupLockTimer - delta);
    this.updateTurn(delta);
    this.updateRobotVisualState(delta, catchTimerBeforeUpdate);
    this.staminaRecoveryDelay = Math.max(0, this.staminaRecoveryDelay - delta);
    this.aerialPassCatchTimer = Math.max(0, this.aerialPassCatchTimer - delta);
    this.quickShotReadyTimer = Math.max(0, this.quickShotReadyTimer - delta);
    this.passChainBlockTimer = Math.max(0, this.passChainBlockTimer - delta);
    if (!this.hasBall) {
      this.quickShotReadyTimer = 0;
      this.clearPostPassAction();
    } else if (this.postPassAction && Date.now() >= this.postPassAction.expiresAt) {
      this.clearPostPassAction();
    }
    if (this.isWitchStyle() && (this.reflectChantTimer > 0 || this.reflectShieldTimer > 0)) {
      this.reflectChantTimer = 0;
      this.reflectShieldTimer = 0;
    }
    if (this.dodgeTimer <= 0) {
      this.dodgeType = "none";
    }

    if (this.defeated) {
      this.leaveTimer += delta;
      this.state = "defeated";
      this.updateJump(delta, config);
      return;
    }

    if (this.downTimer > 0) {
      this.downTimer -= delta;
      this.state = "down";
      this.applyKnockback(delta, area);
      this.updateJump(delta, config);
      if (this.downTimer <= 0 && this.hp <= 0) {
        this.defeated = true;
      }
      return;
    }

    if (this.hitRecoveryTimer > 0) {
      this.stunTimer = Math.max(0, this.stunTimer - delta);
      this.vx = 0;
      this.vy = 0;
      this.state = "damaged";
      this.applyKnockback(delta, area);
      this.updateJump(delta, config);
      return;
    }

    this.stunTimer = Math.max(0, this.stunTimer - delta);
    if (this.stunTimer > 0) {
      this.vx = 0;
      this.vy = 0;
      this.state = "damaged";
      this.updateJump(delta, config);
      return;
    }

    if (this.isWitchStyle() && this.reflectChantTimer > 0) {
      this.vx = 0;
      this.vy = 0;
      this.state = "reflectChant";
      this.updateJump(delta, config);
      return;
    }

    const moveX = controls.moveX || 0;
    const moveY = controls.moveY || 0;
    const length = Math.hypot(moveX, moveY) || 1;
    const moving = Math.hypot(moveX, moveY) > 0.08;
    if (controls.faceDirection) {
      this.applyVisualDirection(controls.faceDirection);
      this.cancelPendingTurn();
    } else if (controls.lockFacing || !moving) {
      this.cancelPendingTurn();
    } else if (moving) {
      this.requestVisualDirection(moveX, moveY, config.turnDuration);
    }

    const airborne = this.jumpZ > 0 || this.jumpVelocity > 0;
    this.isDashing = Boolean(controls.dash && moving && this.dodgeTimer <= 0);

    const duckSlow = this.dodgeType === "duck" && this.dodgeTimer > 0 ? 0.08 : 1;
    const turnSlow = this.turnTimer > 0 ? config.turnSpeedMultiplier : 1;
    const vampireDashScale = this.isVampireStyle() && this.isDashing ? 1.35 : 1;
    const dashMultiplier = this.isDashing ? (airborne ? 1 + (config.dashSpeedMultiplier - 1) * 0.5 : config.dashSpeedMultiplier) * vampireDashScale : 1;
    const overdriveScale = this.isRobotOverdrive() ? ROBOT_OVERDRIVE_CONFIG.moveSpeedScale : 1;
    const victoryMoveScale = this.hasVictoryMarchBuff() ? VICTORY_MARCH_CONFIG.moveSpeedScale : 1;
    const rhythmMoveScale = this.hasRhythmStepBuff() ? RHYTHM_STEP_CONFIG.moveSpeedScale : 1;
    const speed = this.speed * overdriveScale * victoryMoveScale * rhythmMoveScale * dashMultiplier * duckSlow * turnSlow * this.slowScale;
    this.vx = (moveX / length) * speed;
    this.vy = (moveY / length) * speed;
    this.updateRunup(delta, moving && duckSlow > 0.5 && this.throwLockTimer <= 0, moveX / length, moveY / length);

    this.x += this.vx * delta;
    this.y += this.vy * delta;
    this.applyKnockback(delta, area);
    if (!allowRingOut && !airborneBeforeMove && startedInsideArea) {
      this.clampToArea(area);
    }
    this.updateJump(delta, config);

    if (this.invincibleTime <= 0) {
      this.isDamaged = false;
    }

    if (this.isDamaged && this.invincibleTime > 0) {
      this.state = "damaged";
    } else if (this.throwTimer > 0) {
      this.state = "throwing";
    } else if (this.reflectShieldTimer > 0 && this.isWitchStyle()) {
      this.state = "reflectShield";
    } else if (this.catchTimer > 0) {
      this.state = "catching";
    } else if (this.dodgeTimer > 0) {
      this.state = "dodging";
    } else if (Math.abs(moveX) > 0.05 || Math.abs(moveY) > 0.05) {
      this.state = "run";
    } else if (this.hasBall) {
      this.state = "holding";
    } else {
      this.state = "idle";
    }
  }

  updateJump(delta, config) {
    if (this.jumpZ > 0 || this.jumpVelocity > 0) {
      this.jumpZ += this.jumpVelocity * delta;
      this.jumpVelocity -= config.jumpGravity * delta;
      if (this.jumpZ <= 0) {
        this.jumpZ = 0;
        this.jumpVelocity = 0;
      }
    }
  }

  jump(config) {
    if (this.defeated || this.downTimer > 0 || this.hitRecoveryTimer > 0 || this.jumpZ > 0 || this.jumpVelocity > 0) return;
    const overdriveScale = this.isRobotOverdrive() ? ROBOT_OVERDRIVE_CONFIG.jumpScale : 1;
    this.jumpVelocity = config.jumpVelocity * this.getStatScale("jump", 0.08) * overdriveScale;
    this.state = "jumping";
  }

  updateRunup(delta, canCharge, dirX, dirY) {
    if (!canCharge) {
      this.runupTime = Math.max(0, this.runupTime - delta * 1.4);
      return;
    }

    const dot = dirX * this.runupDirX + dirY * this.runupDirY;
    if (this.runupTime > 0 && dot < 0.72) {
      this.runupTime = 0;
    }
    this.runupDirX = dirX;
    this.runupDirY = dirY;
    this.runupTime = Math.min(2, this.runupTime + delta);
  }

  startCatch(duration) {
    if (this.defeated || this.downTimer > 0 || this.hitRecoveryTimer > 0) return;
    if (this.reflectChantTimer > 0) return;
    if (this.dodgeTimer > 0) return;
    this.catchTimer = duration;
    this.state = "catching";
  }

  startCatchSuccess() {
    if (this.defeated || this.downTimer > 0) return;
    this.catchSuccessTimer = 0.28;
    this.state = "catching";
  }

  applySlow(scale, duration) {
    this.slowScale = Math.min(this.slowScale || 1, scale);
    this.slowTimer = Math.max(this.slowTimer || 0, duration);
  }

  applyVictoryMarch(duration) {
    this.victoryMarchTimer = Math.max(this.victoryMarchTimer || 0, duration);
  }

  applyRhythmStep(duration) {
    this.rhythmStepTimer = Math.max(this.rhythmStepTimer || 0, duration);
  }

  hasRhythmStepBuff() {
    return this.rhythmStepTimer > 0;
  }

  hasVictoryMarchBuff() {
    return this.victoryMarchTimer > 0;
  }

  getVictoryMarchAttackScale() {
    return this.hasVictoryMarchBuff() ? VICTORY_MARCH_CONFIG.attackScale : 1;
  }

  getVictoryMarchShotSpeedScale() {
    return this.hasVictoryMarchBuff() ? VICTORY_MARCH_CONFIG.shotSpeedScale : 1;
  }

  getVictoryMarchCatchScale() {
    return this.hasVictoryMarchBuff() ? VICTORY_MARCH_CONFIG.catchScale : 1;
  }

  startCounterOpportunity(sourceDamage, target, config, chainCount = 0) {
    if (this.defeated || this.downTimer > 0 || !this.hasBall) return;
    this.counterReadyTimer = config.lockDuration;
    this.counterWindowTimer = config.lockDuration + config.windowDuration;
    const cpuCounterAutoScale = this.cpuControlled ? 0.7 : 1;
    this.counterAutoTimer = config.lockDuration + (0.12 + Math.random() * 0.16) * cpuCounterAutoScale;
    this.counterSourceDamage = Math.max(0, sourceDamage || 0);
    this.counterTarget = target || null;
    this.counterVisualIntensity = Math.max(1, Math.min(2.5, this.counterSourceDamage / 32));
    this.counterChainCount = Math.max(0, chainCount || 0);
  }

  canCounterThrow() {
    return this.hasBall && this.counterWindowTimer > 0 && this.counterReadyTimer <= 0 && this.counterSourceDamage > 0;
  }

  clearCounterOpportunity() {
    this.counterReadyTimer = 0;
    this.counterWindowTimer = 0;
    this.counterAutoTimer = 0;
    this.counterSourceDamage = 0;
    this.counterTarget = null;
    this.counterVisualIntensity = 0;
    this.counterChainCount = 0;
  }

  stun(duration) {
    if (this.defeated || this.downTimer > 0) return;
    this.stunTimer = Math.max(this.stunTimer, duration);
    this.state = "damaged";
  }

  startDodge(moveX, moveY, config) {
    if (this.defeated || this.downTimer > 0 || this.hitRecoveryTimer > 0 || this.dodgeTimer > 0 || this.dodgeCooldownTimer > 0) return false;
    if (this.reflectChantTimer > 0) return false;

    this.catchTimer = 0;
    this.catchSuccessTimer = 0;
    this.dodgeType = "duck";
    this.dodgeTimer = config.duckDuration;
    this.dodgeCooldownTimer = config.dodgeCooldown;
    this.pickupLockTimer = Math.max(this.pickupLockTimer || 0, config.duckDuration + 0.25);
    this.robotDodgeDirection = Math.abs(moveX) > 0.08 ? Math.sign(moveX) : this.facing;
    this.state = "dodging";
    return true;
  }

  startReflectShield() {
    return false;
  }

  updateRobotVisualState(delta, catchTimerBeforeUpdate) {
    if (!this.isRobotStyle()) return;

    this.robotCatchMissTimer = Math.max(0, this.robotCatchMissTimer - delta);
    if (
      catchTimerBeforeUpdate > 0 &&
      this.catchTimer <= 0 &&
      this.catchSuccessTimer <= 0 &&
      !this.hasBall
    ) {
      this.robotCatchMissTimer = 0.18;
    }

    if (this.visualDirection !== this.robotHeadDirection) {
      this.robotHeadDirection = this.visualDirection;
      this.robotVisualTurnTimer = 0.1;
    }
    if (this.robotVisualTurnTimer > 0) {
      this.robotVisualTurnTimer = Math.max(0, this.robotVisualTurnTimer - delta);
      if (this.robotVisualTurnTimer <= 0.0001) {
        this.robotVisualTurnTimer = 0;
        this.robotBodyDirection = this.robotHeadDirection;
      }
    } else {
      this.robotBodyDirection = this.robotHeadDirection;
    }
  }

  getMoveDirection(moveX, moveY) {
    if (Math.abs(moveY) > Math.abs(moveX)) return moveY < 0 ? "up" : "down";
    return moveX < 0 ? "left" : "right";
  }

  requestVisualDirection(moveX, moveY, duration) {
    const nextDirection = this.getMoveDirection(moveX, moveY);
    if (nextDirection === this.visualDirection) {
      this.cancelPendingTurn();
      return;
    }

    if (duration <= 0) {
      this.applyVisualDirection(nextDirection);
      this.cancelPendingTurn();
      return;
    }

    const opposite = {
      left: "right",
      right: "left",
      up: "down",
      down: "up"
    };
    if (opposite[this.visualDirection] === nextDirection) {
      if (this.pendingVisualDirection !== nextDirection) {
        this.pendingVisualDirection = nextDirection;
        this.turnTimer = duration;
      }
      return;
    }

    this.applyVisualDirection(nextDirection);
    this.cancelPendingTurn();
  }

  updateTurn(delta) {
    if (this.turnTimer <= 0) return;
    this.turnTimer = Math.max(0, this.turnTimer - delta);
    if (this.turnTimer <= 0 && this.pendingVisualDirection) {
      this.applyVisualDirection(this.pendingVisualDirection);
      this.pendingVisualDirection = null;
    }
  }

  cancelPendingTurn() {
    this.turnTimer = 0;
    this.pendingVisualDirection = null;
  }

  applyVisualDirection(direction) {
    this.visualDirection = direction;
    if (direction === "left" || direction === "right") {
      this.facing = direction === "right" ? 1 : -1;
    }
  }

  consumeStamina(amount, recoveryDelay) {
    this.stamina = this.maxStamina;
    this.staminaRecoveryDelay = 0;
    return true;
  }

  drainStamina(amount, recoveryDelay) {
    this.stamina = this.maxStamina;
    this.staminaRecoveryDelay = 0;
  }

  markThrowing(duration, kind = "shoot") {
    this.throwTimer = duration;
    this.throwKind = kind;
    this.throwPhase = duration > (kind === "shoot" ? 0.26 : 0.2) ? "windup" : "release";
    this.state = "throwing";
  }

  takeDamage(amount, sourceDirection, config, knockbackScale = 1, ignoreDodge = false) {
    if (this.defeated || this.invincibleTime > 0 || (!ignoreDodge && this.dodgeTimer > 0)) return false;

    const finalAmount = this.getIncomingDamageAmount(amount);
    const finalKnockbackScale = knockbackScale * this.getIncomingKnockbackScale();
    this.hp = Math.max(0, this.hp - finalAmount);
    this.isDamaged = true;
    this.invincibleTime = config.invincibleTime;
    this.hitRecoveryTimer = config.hitRecoveryDuration;
    this.catchTimer = 0;
    this.quickShotReadyTimer = 0;
    this.throwTimer = 0;
    this.throwPhase = "none";
    this.throwKind = "none";
    this.dodgeTimer = 0;
    this.reflectChantTimer = 0;
    this.reflectShieldTimer = 0;
    this.clearCounterOpportunity();
    const damageRatio = Math.max(0.65, Math.min(2.1, finalAmount / 20));
    const isDefeatHit = this.hp <= 0;
    const knockbackMultiplier = (isDefeatHit ? 4 : 2) * finalKnockbackScale;
    this.knockbackX = sourceDirection * config.knockbackSpeed * damageRatio * knockbackMultiplier;
    this.knockbackY = (-90 + Math.random() * 180) * damageRatio * knockbackMultiplier;

    if (this.hp <= 0) {
      this.hasBall = false;
      this.downTimer = config.downTime;
      this.state = "down";
    }

    return true;
  }

  takeBurnDamage(amount, config) {
    if (this.defeated || this.hp <= 0) return false;
    this.hp = Math.max(0, this.hp - this.getIncomingDamageAmount(amount));
    this.isDamaged = true;
    this.reflectChantTimer = 0;
    this.reflectShieldTimer = 0;
    if (this.hp <= 0) {
      this.hasBall = false;
      this.downTimer = config.downTime;
      this.state = "down";
    }
    return true;
  }

  getHitCircle() {
    const ducking = this.dodgeType === "duck" && this.dodgeTimer > 0;
    return {
      x: this.x,
      y: this.y - (ducking ? 28 : 54) - this.jumpZ,
      r: ducking ? this.radius * 0.75 : this.radius * 1.15
    };
  }

  getHitBox() {
    const ducking = this.dodgeType === "duck" && this.dodgeTimer > 0;
    const scale = this.lastDrawScale || 1;
    const width = (ducking ? 54 : 62 * 1.2) * scale;
    const top = this.y - this.jumpZ - (ducking ? 82 : 108) * scale;
    const bottom = this.y - this.jumpZ + 18 * scale;
    const heightScale = ducking ? 1 : 1.15;
    const centerY = (top + bottom) * 0.5;
    const height = (bottom - top) * heightScale;
    return {
      x: this.x - width * 0.5,
      y: centerY - height * 0.5,
      w: width,
      h: height
    };
  }

  getCatchBox(config) {
    const width = config.catchWidth;
    const height = config.catchHeight;
    const x = this.x + this.facing * (this.radius + width * 0.45);
    return {
      x: x - width * 0.5,
      y: this.y - 86 - this.jumpZ,
      w: width,
      h: height
    };
  }

  getScale(config) {
    const t = Math.max(0, Math.min(1, (this.y - config.depthTop) / (config.depthBottom - config.depthTop)));
    return (0.72 + t * 0.34) * (config.characterScale || 1);
  }

  applyKnockback(delta, area) {
    this.x += this.knockbackX * delta;
    this.y += this.knockbackY * delta;
    this.knockbackX *= Math.pow(0.04, delta);
    this.knockbackY *= Math.pow(0.04, delta);
    if (this.jumpZ <= 0 && this.jumpVelocity <= 0 && this.isInsideArea(area)) {
      this.clampToArea(area);
    }
  }

  clampToArea(area) {
    if (!area) return;
    const rects = area.rects || [area];
    if (this.isInsideArea(area)) return;

    let best = null;
    let bestDistance = Infinity;
    for (const rect of rects) {
      const point = this.clampPointToAreaPart(this.x, this.y, rect);
      const x = point.x;
      const y = point.y;
      const distance = Math.hypot(this.x - x, this.y - y);
      if (distance < bestDistance) {
        best = { x, y };
        bestDistance = distance;
      }
    }

    if (best) {
      this.x = best.x;
      this.y = best.y;
    }
  }

  isInsideArea(area) {
    if (!area) return true;
    const rects = area.rects || [area];
    return rects.some((rect) => this.isInsideAreaPart(rect));
  }

  isInsideAreaPart(rect) {
    if (rect.trapezoid) {
      const bounds = this.getTrapezoidBoundsAtY(rect.trapezoid, this.y);
      return Boolean(bounds) && this.x >= bounds.left + this.radius && this.x <= bounds.right - this.radius;
    }
    return (
      this.x >= rect.x + this.radius &&
      this.x <= rect.x + rect.w - this.radius &&
      this.y >= rect.y + this.radius &&
      this.y <= rect.y + rect.h - this.radius
    );
  }

  clampPointToAreaPart(x, y, rect) {
    if (rect.trapezoid) {
      const clampedY = Math.max(rect.trapezoid.yTop + this.radius, Math.min(rect.trapezoid.yBottom - this.radius, y));
      const bounds = this.getTrapezoidBoundsAtY(rect.trapezoid, clampedY);
      if (!bounds) return { x, y: clampedY };
      return {
        x: Math.max(bounds.left + this.radius, Math.min(bounds.right - this.radius, x)),
        y: clampedY
      };
    }
    return {
      x: Math.max(rect.x + this.radius, Math.min(rect.x + rect.w - this.radius, x)),
      y: Math.max(rect.y + this.radius, Math.min(rect.y + rect.h - this.radius, y))
    };
  }

  getTrapezoidBoundsAtY(trapezoid, y) {
    if (y < trapezoid.yTop || y > trapezoid.yBottom) return null;
    const t = (y - trapezoid.yTop) / Math.max(1, trapezoid.yBottom - trapezoid.yTop);
    return {
      left: trapezoid.leftTop + (trapezoid.leftBottom - trapezoid.leftTop) * t,
      right: trapezoid.rightTop + (trapezoid.rightBottom - trapezoid.rightTop) * t
    };
  }

  draw(context, config, debugMode, isControlled, isPassTarget, isShootTarget, showHitbox = false, renderScaleCompensation = 1, special = false, expression = null) {
    if (this.defeated && this.leaveTimer > config.exitDelay) return;

    const blinkOff = this.defeated
      ? Math.floor(this.leaveTimer * 16) % 2 === 0
      : this.invincibleTime > 0 && Math.floor(this.invincibleTime * 18) % 2 === 0;
    if (blinkOff) return;

    const scale = this.getScale(config) * renderScaleCompensation * this.getCharacterVisualScale();
    this.lastDrawScale = scale;
    const drawY = this.y - this.jumpZ;
    const motionTime = performance.now();
    context.save();
    context.translate(this.x, this.y);
    context.scale(scale, scale);

    context.fillStyle = "rgba(45, 35, 20, 0.24)";
    context.beginPath();
    context.ellipse(0, 10, 28, 9, 0, 0, Math.PI * 2);
    context.fill();

    if (this.jumpZ > 0) {
      context.strokeStyle = "rgba(255,255,255,0.65)";
      context.lineWidth = 3;
      context.beginPath();
      context.arc(0, 10, 34 + this.jumpZ * 0.12, 0.2, Math.PI - 0.2);
      context.stroke();
    }

    context.restore();

    if (showHitbox) {
      this.drawHitShape(context);
    }

    this.drawModelCharacter(context, scale, drawY, motionTime, config, special, expression);
    if (this.hasVictoryMarchBuff()) {
      this.drawVictoryMarchAura(context, scale, drawY, motionTime);
    }

    if (this.hasBall) {
      this.drawHeldBall(context, scale);
    }
    if (this.catchTimer > 0) {
      this.drawCatchPose(context, config);
    }
    if (isControlled && !this.defeated) {
      this.drawControlMarker(context);
    }
    if (isPassTarget && !this.defeated) {
      this.drawPassMarker(context);
    }
    if (isShootTarget && !this.defeated) {
      this.drawShootMarker(context);
    }
    this.drawStatusBars(context);
    if (debugMode) {
      this.drawDebug(context, config);
    }
  }

  drawModelCharacter(context, scale, drawY, motionTime, config, special = false, expression = null) {
    const mood = CharacterArt.mood(this, special);
    if (ArkmazArt.draw(context, this, scale, drawY, motionTime, mood)) return;

    if (this.isAlienStyle()) {
      this.drawAlienCharacter(context, scale, drawY, motionTime, mood);
      return;
    }

    if (this.isRobotStyle()) {
      this.drawRobotCharacter(context, scale, drawY, motionTime, config, mood);
      return;
    }

    if (this.isBravesStyle()) {
      BravesArt.draw(context, this, scale, drawY, motionTime, expression || mood);
      return;
    }

    const teamColors = PLAYER_MODEL[this.team] || PLAYER_MODEL.left;
    const colors = {
      ...teamColors,
      suit: this.uniformColor || teamColors.suit,
      pants: this.pantsColor || this.uniformColor || teamColors.suit
    };
    const body = CHARACTER_TYPES[this.characterType] || CHARACTER_TYPES.normal;
    const sumoStyle = this.isSumoStyle();
    const legColor = sumoStyle ? PLAYER_MODEL.skin : colors.pants;
    const crouch = this.dodgeType === "duck" && this.dodgeTimer > 0 ? 1 : 0;
    const movingOnFoot = Math.hypot(this.vx, this.vy) > 15 && !crouch;
    const runAmount = movingOnFoot ? (this.isDashing ? 1.45 : 1) : 0;
    const cadence = this.isDashing ? 44 : 85;
    const stride = Math.sin(motionTime / cadence + this.x * 0.025 + this.y * 0.012) * runAmount;
    const bob = Math.abs(stride) * 4;
    const verticalMotion = this.visualDirection === "up" || this.visualDirection === "down";
    const jumpPose = this.jumpZ > 0 || this.jumpVelocity > 0 ? 1 : 0;
    const damaged = this.state === "damaged" ? 1 : 0;
    const down = this.state === "down" || this.defeated;
    const catchProgress = this.catchTimer > 0
      ? 1 - Math.max(0, Math.min(1, this.catchTimer / Math.max(0.01, config.catchDuration)))
      : 0;
    const catchSuccess = this.catchSuccessTimer > 0 ? 1 : 0;
    const throwProgress = this.state === "throwing"
      ? (this.throwPhase === "windup" ? 0.25 : 1)
      : 0;

    const rootY = crouch * 22 + bob - jumpPose * 4;
    const torsoY = -63 + rootY + crouch * 14;
    const headY = (body.mage ? -103 : -116) + rootY + crouch * 28;
    const hipY = -34 + rootY + crouch * 18;
    const shoulderY = -78 + rootY + crouch * 18;

    const pose = {
      backArm: [
        { x: -18, y: shoulderY },
        { x: -30 - stride * 8, y: -55 + rootY + crouch * 10 },
        { x: -35 - stride * 13, y: -29 + rootY + crouch * 8 }
      ],
      frontArm: [
        { x: 18, y: shoulderY },
        { x: 30 + stride * 8, y: -55 + rootY + crouch * 10 },
        { x: 35 + stride * 13, y: -29 + rootY + crouch * 8 }
      ],
      backLeg: [
        { x: -12, y: hipY },
        { x: -16 - stride * 9, y: -8 + rootY + crouch * 9 },
        { x: -15 - stride * 18, y: 18 + rootY - crouch * 5 }
      ],
      frontLeg: [
        { x: 12, y: hipY },
        { x: 16 + stride * 9, y: -8 + rootY + crouch * 9 },
        { x: 15 + stride * 18, y: 18 + rootY - crouch * 5 }
      ]
    };

    if (verticalMotion && movingOnFoot) {
      pose.backLeg[1].y += stride * 6;
      pose.backLeg[2].y += stride * 12;
      pose.frontLeg[1].y -= stride * 6;
      pose.frontLeg[2].y -= stride * 12;
      pose.backArm[2].y -= stride * 7;
      pose.frontArm[2].y += stride * 7;
    }

    if (jumpPose) {
      pose.backLeg[1].y -= 10;
      pose.backLeg[2].x -= 18;
      pose.backLeg[2].y -= 8;
      pose.frontLeg[1].y -= 8;
      pose.frontLeg[2].x += 16;
      pose.frontLeg[2].y -= 12;
      pose.backArm[2].y -= 14;
      pose.frontArm[2].y -= 12;
    }

    if (crouch) {
      pose.backLeg[1] = { x: -27, y: 2 };
      pose.backLeg[2] = { x: -38, y: 16 };
      pose.frontLeg[1] = { x: 27, y: 2 };
      pose.frontLeg[2] = { x: 38, y: 16 };
      pose.backArm[1] = { x: -28, y: -36 };
      pose.backArm[2] = { x: -14, y: -12 };
      pose.frontArm[1] = { x: 28, y: -36 };
      pose.frontArm[2] = { x: 14, y: -12 };
    }

    if (catchProgress > 0) {
      pose.backArm[1] = { x: -24, y: -108 + rootY };
      pose.backArm[2] = { x: -14, y: -137 + rootY + catchProgress * 4 };
      pose.frontArm[1] = { x: 24, y: -108 + rootY };
      pose.frontArm[2] = { x: 14, y: -137 + rootY + catchProgress * 4 };
    }

    // Turn the upper body away from the held ball, with the hands still on its rim.
    const cradle = mood === "catch" && this.hasBall && !crouch;
    const catchLean = cradle ? (verticalMotion ? .46 : .32) / body.scaleX : 0;
    if (catchSuccess > 0) {
      const distance = -108 / body.scaleY - hipY;
      const offset = cradle ? distance * Math.sin(catchLean) : 0;
      const handY = cradle ? hipY + distance * Math.cos(catchLean) + 7 : -112 + rootY;
      pose.backArm[1] = { x: offset - 23, y: -83 + rootY };
      pose.backArm[2] = { x: offset - 16, y: handY };
      pose.frontArm[1] = { x: 12, y: -61 + rootY };
      pose.frontArm[2] = { x: offset + 16, y: handY };
      pose.backLeg[1].x -= 8;
      pose.frontLeg[1].x += 8;
    }

    if (throwProgress > 0) {
      if (this.throwPhase === "windup" && this.throwKind === "shoot") {
        pose.frontArm[1] = { x: -16, y: -108 + rootY };
        pose.frontArm[2] = { x: -62, y: -126 + rootY };
        pose.backArm[1] = { x: 24, y: -62 + rootY };
        pose.backArm[2] = { x: 42, y: -36 + rootY };
        pose.frontLeg[1].x += 10;
        pose.backLeg[1].x -= 8;
      } else if (this.throwPhase === "windup") {
        pose.frontArm[1] = { x: -10, y: -92 + rootY };
        pose.frontArm[2] = { x: -42, y: -98 + rootY };
        pose.backArm[2] = { x: 28, y: -39 + rootY };
      } else {
        pose.frontArm[1] = { x: 53, y: -76 + rootY };
        pose.frontArm[2] = { x: 78, y: -53 + rootY };
        pose.backArm[1] = { x: -34, y: -62 + rootY };
        pose.backArm[2] = { x: -45, y: -34 + rootY };
        pose.backLeg[1].x -= 8;
        pose.frontLeg[1].x += 12;
      }
    }

    this.applyLegLength(pose.backLeg, hipY, body.legLength);
    this.applyLegLength(pose.frontLeg, hipY, body.legLength);
    if (cradle) {
      // Keep the waist covered on narrow uniforms without moving either foot.
      pose.backLeg[0] = { x: -5, y: hipY - 9 };
      pose.frontLeg[0] = { x: 10, y: hipY - 6 };
    }

    context.save();
    context.translate(this.x, drawY);
    const verticalView = this.visualDirection === "up" || this.visualDirection === "down";
    context.scale(scale * body.scaleX * (verticalView ? 1 : this.facing), scale * body.scaleY);
    if (verticalView) {
      context.scale(0.9, 1);
    }
    if (down) {
      context.rotate(-0.92);
      context.scale(1.12, 0.78);
    } else if (damaged) {
      context.rotate(-0.12);
    }

    context.lineJoin = "round";
    context.lineCap = "round";
    const trim = sumoStyle ? null : this.trimColor;
    const sleeve = sumoStyle ? null : colors.suit;
    CharacterArt.limb(context, pose.backLeg, legColor, 11 * body.legWidth, null, trim, true);
    CharacterArt.foot(context, pose.backLeg[2], colors.pants, sumoStyle);
    if (cradle) {
      CharacterArt.limb(context, pose.frontLeg, legColor, 12 * body.legWidth, null, trim, true);
      CharacterArt.foot(context, pose.frontLeg[2], colors.pants, sumoStyle);
      context.translate(0, hipY);
      context.rotate(catchLean);
      context.translate(0, -hipY);
    }
    CharacterArt.limb(context, pose.backArm, PLAYER_MODEL.skinShade, 9 * body.armWidth, sleeve, trim);

    CharacterArt.jersey(context, this, 0, torsoY, colors, body, sumoStyle);
    if (this.uniformEmblem === "usaFlag") {
      this.drawUsaSleeveCuff(context, pose.backArm, 9 * body.armWidth);
    }

    if (!cradle) {
      CharacterArt.limb(context, pose.frontLeg, legColor, 12 * body.legWidth, null, trim, true);
      CharacterArt.foot(context, pose.frontLeg[2], colors.pants, sumoStyle);
    }
    if (sumoStyle) CharacterArt.sumoBelt(context, torsoY, body, this);
    CharacterArt.limb(context, pose.frontArm, this.faceColor, 10 * body.armWidth, sleeve, trim);
    if (this.uniformEmblem === "usaFlag") {
      this.drawUsaSleeveCuff(context, pose.frontArm, 10 * body.armWidth);
    }
    if (body.mage) CharacterArt.skirt(context, colors.suit, torsoY);

    if (crouch) {
      context.save();
      context.translate(0, headY + 7);
      context.rotate(verticalMotion ? 0 : 0.16);
      context.scale(0.76 * (body.headScale || 1), 0.76 * (body.headScale || 1));
      CharacterArt.head(context, this, 0, 0, this.visualDirection, body, sumoStyle, mood);
      if (body.mage) {
        this.drawMageHat(context, 0, 0, colors);
      }
      context.restore();
    } else {
      if (body.headScale && body.headScale !== 1) {
        context.save();
        context.translate(0, headY);
        context.scale(body.headScale, body.headScale);
        CharacterArt.head(context, this, 0, 0, this.visualDirection, body, sumoStyle, mood);
        context.restore();
      } else {
        CharacterArt.head(context, this, 0, headY, this.visualDirection, body, sumoStyle, mood);
      }
      if (body.mage) {
        this.drawMageHat(context, 0, headY, colors);
      }
    }
    context.restore();
  }

  drawHitShape(context) {
    const hit = this.getHitBox();
    context.save();
    context.fillStyle = this.team === "left" ? "rgba(0, 87, 255, 0.16)" : "rgba(240, 24, 24, 0.16)";
    context.strokeStyle = this.team === "left" ? "rgba(0, 87, 255, 0.42)" : "rgba(240, 24, 24, 0.42)";
    context.lineWidth = 2;
    this.roundRect(context, hit.x, hit.y, hit.w, hit.h, 18);
    context.fill();
    context.stroke();
    context.restore();
  }

  applyLegLength(points, hipY, scale = 1) {
    if (scale === 1) return;
    for (let i = 1; i < points.length; i += 1) {
      points[i].y = hipY + (points[i].y - hipY) * scale;
    }
  }

  isSumoStyle() {
    return this.uniformEmblem === "sumo" || this.uniformEmblem === "sumoGold";
  }

  isRobotStyle() {
    return this.uniformEmblem === "robot" || this.uniformEmblem === "robotCaptain";
  }

  drawVictoryMarchAura(context, scale, drawY, motionTime) {
    const pulse = 0.5 + Math.sin(motionTime / 130 + this.x * 0.02) * 0.5;
    context.save();
    context.translate(this.x, drawY);
    context.scale(scale, scale);
    context.globalCompositeOperation = "lighter";
    context.globalAlpha = 0.26 + pulse * 0.2;
    context.fillStyle = "rgba(255, 216, 61, 0.18)";
    context.beginPath();
    context.ellipse(0, -55, 44 + pulse * 10, 66 + pulse * 12, 0, 0, Math.PI * 2);
    context.fill();
    context.globalAlpha = 0.36 + pulse * 0.22;
    context.strokeStyle = "#ffd83d";
    context.lineWidth = 6;
    context.beginPath();
    context.ellipse(0, -62, 40 + pulse * 10, 62 + pulse * 13, 0, 0, Math.PI * 2);
    context.stroke();
    context.globalAlpha = 0.68;
    context.fillStyle = "#fff4a8";
    context.font = "bold 20px Meiryo, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("♪", -26, -96 + Math.sin(motionTime / 180) * 8);
    context.fillText("♫", 30, -78 + Math.cos(motionTime / 160) * 8);
    context.globalAlpha = 0.52;
    context.fillStyle = "#ffffff";
    for (let index = 0; index < 6; index += 1) {
      const angle = motionTime / 420 + index * Math.PI * 2 / 6;
      context.beginPath();
      context.arc(Math.cos(angle) * (34 + pulse * 8), -60 + Math.sin(angle) * (48 + pulse * 8), 3, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  isBravesStyle() {
    return String(this.uniformEmblem || "").startsWith("braves-");
  }

  isAlienStyle() {
    return this.characterType === "alien" || this.uniformEmblem === "galactako";
  }

  isDemonStyle() {
    return this.characterType === "demon" || this.uniformEmblem === "arkmaLord";
  }

  isShieldDevilStyle() {
    return this.characterType === "shieldDevil" || this.uniformEmblem === "shieldDevil";
  }

  isWitchStyle() {
    return this.characterType === "witch" || this.uniformEmblem === "witch";
  }

  isMiniDevilStyle() {
    return this.characterType === "miniDevil" || this.uniformEmblem === "miniDevil";
  }

  isLavaGolemStyle() {
    return this.characterType === "lavaGolem" || this.uniformEmblem === "lavaGolem";
  }

  getIncomingDamageAmount(amount) {
    return amount * this.getDefenseDamageScale();
  }

  getIncomingKnockbackScale() {
    return this.isDemonStyle() ? 0.5 : 1;
  }

  getLavaGolemHeatStage() {
    if (!this.isLavaGolemStyle()) return 0;
    const hpRatio = this.hp / Math.max(1, this.maxHp);
    if (hpRatio <= 0.2) return 4;
    if (hpRatio <= 0.4) return 3;
    if (hpRatio <= 0.6) return 2;
    if (hpRatio <= 0.8) return 1;
    return 0;
  }

  getLavaGolemPowerScale() {
    const stage = this.getLavaGolemHeatStage();
    if (stage >= 4) return 1.3;
    if (stage >= 2) return 1.2;
    if (stage >= 1) return 1.1;
    return 1;
  }

  getLavaGolemHeatPalette() {
    const palettes = [
      { rock: this.faceColor || "#4a3024", edge: "#1b100c", shadow: "#2a1a14", highlight: "#6a4030", limb: "#4a3024", foot: "#3a241b", horn: "#281713", lava: this.trimColor || "#ff7a1f", core: "#ffd36a" },
      { rock: "#5a2f24", edge: "#2a0f0a", shadow: "#321510", highlight: "#7c3a2a", limb: "#5a2f24", foot: "#462119", horn: "#35130e", lava: "#ff8424", core: "#ffd96a" },
      { rock: "#6f2b20", edge: "#35100a", shadow: "#3f120c", highlight: "#963727", limb: "#6f2b20", foot: "#561b13", horn: "#45120b", lava: "#ff6b1d", core: "#ffe06a" },
      { rock: "#85251a", edge: "#3d0b07", shadow: "#4a0e09", highlight: "#b33725", limb: "#85251a", foot: "#68130d", horn: "#560d08", lava: "#ff5520", core: "#ffe86a" },
      { rock: "#b51e14", edge: "#520806", shadow: "#5c0906", highlight: "#ef3b20", limb: "#b51e14", foot: "#831006", horn: "#6b0805", lava: "#ff3218", core: "#fff06a" }
    ];
    return palettes[this.getLavaGolemHeatStage()] || palettes[0];
  }

  isVampireStyle() {
    return this.characterType === "vampire" || this.uniformEmblem === "vampire";
  }

  getCharacterVisualScale() {
    if (this.isBravesStyle()) {
      if (this.uniformEmblem === "braves-hero") return 1.1;
      if (this.uniformEmblem === "braves-paladin") return 1.15;
      if (this.uniformEmblem === "braves-warrior") return 1.66;
      if (this.uniformEmblem === "braves-mage") return 0.9;
    }
    return this.isDemonStyle()
      ? 1.6
      : this.isLavaGolemStyle()
        ? 1.92
        : this.isAlienStyle() && (this.isCaptain || this.uniformEmblem === "galactakoCaptain")
          ? 1.16
          : 1;
  }

  getGrandHealGemStyle() {
    const uses = this.grandHealUsesRemaining ?? 3;
    if (uses >= 3) {
      return { core: "#fffdf0", edge: "#ffd96a", glow: "#ffffff", glowAlpha: 0.72, glowRadius: 23, starScale: 1 };
    }
    if (uses === 2) {
      return { core: "#ffe082", edge: "#d8a933", glow: "#ffd96a", glowAlpha: 0.48, glowRadius: 18, starScale: 0.88 };
    }
    if (uses === 1) {
      return { core: "#fff1a6", edge: "#c9a64a", glow: "#fff1a6", glowAlpha: 0.28, glowRadius: 12, starScale: 0.72 };
    }
    return { core: "#8d9298", edge: "#62666c", glow: "#000000", glowAlpha: 0, glowRadius: 8, starScale: 0.58 };
  }

  isRobotOverdrive() {
    return (
      this.isRobotStyle() &&
      !this.defeated &&
      this.hp > 0 &&
      this.hp / Math.max(1, this.maxHp) <= ROBOT_OVERDRIVE_CONFIG.hpRatio
    );
  }

  getEffectiveThrowPower() {
    return this.throwPower *
      (this.isRobotOverdrive() ? ROBOT_OVERDRIVE_CONFIG.powerScale : 1) *
      (this.isLavaGolemStyle() ? 1.18 * this.getLavaGolemPowerScale() : 1) *
      this.getVictoryMarchAttackScale();
  }

  getAlienFloatOffset(motionTime = performance.now()) {
    if (!this.isAlienStyle()) return 0;
    const moving = Math.hypot(this.vx, this.vy) > 15;
    const base = 15 + Math.sin(motionTime / 420 + this.x * 0.018 + this.y * 0.01) * 5;
    return base + (moving ? Math.sin(motionTime / 180) * 3 : 0);
  }

  drawAlienCharacter(context, scale, drawY, motionTime, mood) {
    const captain = this.isCaptain || this.uniformEmblem === "galactakoCaptain";
    const moving = Math.hypot(this.vx, this.vy) > 15;
    const crouch = this.dodgeType === "duck" && this.dodgeTimer > 0;
    const damaged = this.state === "damaged";
    const down = this.state === "down" || this.defeated;
    const catchProgress = this.catchTimer > 0 ? 1 : this.catchSuccessTimer > 0 ? 0.6 : 0;
    const throwWindup = this.state === "throwing" && this.throwPhase === "windup";
    const throwRelease = this.state === "throwing" && this.throwPhase === "release";
    const floatLift = this.getAlienFloatOffset(motionTime);
    const drift = moving ? Math.sin(motionTime / (this.isDashing ? 90 : 150) + this.x * 0.02) : 0;
    const cradle = mood === "catch" && this.hasBall;
    const lean = cradle ? .36 : this.isDashing ? -this.facing * 0.12 : moving ? -this.facing * 0.05 : 0;
    const bodyColor = this.faceColor || "#48d7b8";
    const shadeColor = this.hairColor || "#167f9d";
    const tentacleCount = captain ? 7 : 5;
    const tentacleCenter = (tentacleCount - 1) / 2;

    context.save();
    context.translate(this.x, drawY - floatLift);
    context.scale(scale * this.facing, scale);
    if (down) {
      context.rotate(-0.95);
      context.scale(1.1, 0.8);
    } else {
      context.rotate(lean + (damaged ? -0.12 : 0));
      if (crouch) context.scale(1.08, 0.82);
    }

    context.fillStyle = "rgba(35, 80, 82, 0.18)";
    context.beginPath();
    context.ellipse(0, 28 + floatLift * 0.16, 38, 10, 0, 0, Math.PI * 2);
    context.fill();

    const tentacleBaseY = -38;
    for (let index = 0; index < tentacleCount; index += 1) {
      const t = index - tentacleCenter;
      const phase = motionTime / 190 + index * 1.35 + this.x * 0.015;
      const sway = Math.sin(phase) * (moving ? 10 : 5) + drift * 4;
      const dashBend = this.isDashing ? -this.facing * (8 + index * 1.5) : 0;
      const startX = t * (captain ? 10 : 12);
      const midX = startX + sway * 0.35 + dashBend * 0.35;
      const endX = startX + sway + dashBend;
      const endY = (captain ? 24 : 20) + Math.cos(phase * 0.8) * 5;
      const tip = index % 2 === 0 ? shadeColor : bodyColor;
      context.strokeStyle = CharacterArt.ramp(context, 0, -35, 0, 24, "#132252", shadeColor, tip, "#193969");
      context.lineWidth = Math.max(5, (captain ? 11 : 10) - Math.abs(t));
      context.lineCap = "round";
      context.beginPath();
      context.moveTo(startX, tentacleBaseY);
      context.quadraticCurveTo(midX, -10, endX, endY);
      context.stroke();
      context.strokeStyle = "rgba(182,255,248,0.55)";
      context.lineWidth = 2;
      context.stroke();


      context.fillStyle = captain
        ? (index % 2 === 0 ? "rgba(255,216,74,0.76)" : "rgba(124,255,203,0.72)")
        : "rgba(202,255,247,0.45)";
      context.beginPath();
      context.arc(endX - this.facing * 2, endY - 2, captain ? 4.2 : 2.5, 0, Math.PI * 2);
      context.fill();
    }

    const eyeY = -102 + (catchProgress ? -4 : 0);
    const eyeSpread = this.visualDirection === "up" || this.visualDirection === "down" ? 18 : 20;
    CharacterArt.alien(context, this, captain, eyeY, eyeSpread, throwRelease ? 3 : throwWindup ? -3 : 0, bodyColor, shadeColor, mood);

    if (throwWindup || throwRelease) {
      context.strokeStyle = "#cafff7";
      context.lineWidth = 7;
      context.lineCap = "round";
      const armBack = throwWindup ? -44 : 32;
      const armFront = throwWindup ? -70 : 58;
      context.beginPath();
      context.moveTo(22, -49);
      context.quadraticCurveTo(armBack, -78, armFront, -100);
      context.stroke();
    } else if (catchProgress > 0) {
      context.strokeStyle = "#cafff7";
      context.lineWidth = 7;
      context.lineCap = "round";
      context.beginPath();
      context.moveTo(-24, -58);
      if (cradle) {
        context.quadraticCurveTo(-58, -73, -52, -99);
        context.moveTo(24, -58);
        context.quadraticCurveTo(-3, -59, -20, -94);
      } else {
        context.quadraticCurveTo(-18, -104, -6, -122);
        context.moveTo(24, -58);
        context.quadraticCurveTo(18, -104, 6, -122);
      }
      context.stroke();
    }

    context.restore();
  }

  drawFireDragonCharacter(context, scale, drawY, motionTime) {
    const moving = Math.hypot(this.vx, this.vy) > 15;
    const crouch = this.dodgeType === "duck" && this.dodgeTimer > 0;
    const damaged = this.state === "damaged";
    const down = this.state === "down" || this.defeated;
    const throwWindup = this.state === "throwing" && this.throwPhase === "windup";
    const throwRelease = this.state === "throwing" && this.throwPhase === "release";
    const catching = this.catchTimer > 0 || this.catchSuccessTimer > 0;
    const skin = this.faceColor || "#7c1914";
    const darkSkin = "#4b0e10";
    const belly = "#f0d8a1";
    const lava = "#ff5a1f";
    const lavaDark = "#160507";
    const wingMembrane = "#b81f1f";
    const wingBone = "#0b0708";
    const horn = this.trimColor || "#d9a831";
    const eye = this.eyeColor || "#ffd43b";
    const bob = moving ? Math.abs(Math.sin(motionTime / (this.isDashing ? 55 : 88))) * 3.5 : 0;
    const rootY = (crouch ? 18 : 0) + bob;
    const hipY = -26 + rootY;
    const shoulderY = -89 + rootY;
    const torsoY = -58 + rootY;
    const headY = -135 + rootY + (crouch ? 12 : 0);
    const stride = moving ? Math.sin(motionTime / 84 + this.x * 0.018) * (this.isDashing ? 11 : 7) : 0;
    const flamePulse = 0.7 + Math.sin(motionTime / 85) * 0.3;
    let backHand = { x: -56 - stride * 0.25, y: -43 + rootY };
    let frontHand = { x: 58 + stride * 0.25, y: -43 + rootY };

    if (throwWindup) {
      frontHand = { x: -76, y: -126 + rootY };
      backHand = { x: 48, y: -36 + rootY };
    } else if (throwRelease) {
      frontHand = { x: 90, y: -70 + rootY };
      backHand = { x: -52, y: -44 + rootY };
    } else if (catching) {
      frontHand = { x: 22, y: -122 + rootY };
      backHand = { x: -22, y: -122 + rootY };
    } else if (crouch) {
      frontHand = { x: 42, y: -20 + rootY };
      backHand = { x: -42, y: -20 + rootY };
    }

    context.save();
    context.translate(this.x, drawY);
    context.scale(scale * this.facing, scale);
    if (down) {
      context.rotate(-0.82);
      context.scale(1.14, 0.78);
    } else if (damaged) {
      context.rotate(-0.1);
    }

    context.fillStyle = "rgba(52, 10, 5, 0.3)";
    context.beginPath();
    context.ellipse(0, 24, 52, 11, 0, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = lavaDark;
    context.lineWidth = 16;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(-16, hipY + 13);
    context.quadraticCurveTo(-72, hipY + 28, -94, hipY + 52);
    context.quadraticCurveTo(-64, hipY + 48, -40, hipY + 31);
    context.stroke();
    context.fillStyle = "#2b0909";
    context.beginPath();
    context.moveTo(-96, hipY + 52);
    context.lineTo(-118, hipY + 45);
    context.lineTo(-103, hipY + 66);
    context.closePath();
    context.fill();

    context.save();
    context.globalAlpha = 0.96;
    for (const side of [-1, 1]) {
      context.fillStyle = wingMembrane;
      context.strokeStyle = wingBone;
      context.lineWidth = 5;
      context.beginPath();
      context.moveTo(side * 20, shoulderY + 4);
      context.quadraticCurveTo(side * 72, shoulderY - 42, side * 96, shoulderY - 22);
      context.quadraticCurveTo(side * 76, shoulderY + 26, side * 34, shoulderY + 36);
      context.closePath();
      context.fill();
      context.stroke();
      context.strokeStyle = wingBone;
      context.lineWidth = 4;
      context.beginPath();
      context.moveTo(side * 25, shoulderY + 2);
      context.lineTo(side * 86, shoulderY - 20);
      context.moveTo(side * 35, shoulderY + 29);
      context.lineTo(side * 72, shoulderY - 5);
      context.stroke();
    }
    context.restore();

    this.drawModelLimb(context, [{ x: -19, y: hipY }, { x: -27 - stride, y: -5 + rootY }, { x: -30 - stride * 1.35, y: 18 + rootY }], darkSkin, 18);
    this.drawModelLimb(context, [{ x: 19, y: hipY }, { x: 27 + stride, y: -5 + rootY }, { x: 30 + stride * 1.35, y: 18 + rootY }], darkSkin, 18);
    this.drawDragonFoot(context, { x: -30 - stride * 1.35, y: 18 + rootY });
    this.drawDragonFoot(context, { x: 30 + stride * 1.35, y: 18 + rootY });

    this.drawModelLimb(context, [{ x: -41, y: shoulderY }, { x: -58, y: -63 + rootY }, backHand], skin, 20);
    this.drawModelLimb(context, [{ x: 41, y: shoulderY }, { x: 59, y: -63 + rootY }, frontHand], skin, 22);
    this.drawDragonClaw(context, backHand, -1);
    this.drawDragonClaw(context, frontHand, 1);

    context.fillStyle = skin;
    context.strokeStyle = lavaDark;
    context.lineWidth = 5;
    context.beginPath();
    context.ellipse(0, torsoY, 48, 52, 0, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.fillStyle = belly;
    context.beginPath();
    context.ellipse(0, torsoY + 8, 24, 42, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "rgba(90,45,18,0.45)";
    context.lineWidth = 2;
    for (let y = -16; y <= 30; y += 12) {
      context.beginPath();
      context.moveTo(-17, torsoY + y);
      context.quadraticCurveTo(0, torsoY + y + 5, 17, torsoY + y);
      context.stroke();
    }

    context.strokeStyle = lava;
    context.lineWidth = 3;
    context.lineCap = "round";
    for (const side of [-1, 1]) {
      context.beginPath();
      context.moveTo(side * 27, shoulderY + 3);
      context.lineTo(side * 41, shoulderY + 20);
      context.lineTo(side * 31, shoulderY + 38);
      context.stroke();
      context.beginPath();
      context.moveTo(side * 16, hipY - 4);
      context.lineTo(side * 31, hipY + 9);
      context.stroke();
    }
    context.strokeStyle = lavaDark;
    context.lineWidth = 6;
    context.beginPath();
    context.moveTo(0, headY + 38);
    context.lineTo(0, shoulderY - 5);
    context.lineTo(0, torsoY - 42);
    context.stroke();
    context.fillStyle = "#090607";
    for (let i = 0; i < 5; i += 1) {
      const y = headY + 18 + i * 22;
      context.beginPath();
      context.moveTo(0, y - 20);
      context.lineTo(-9, y);
      context.lineTo(9, y);
      context.closePath();
      context.fill();
    }

    context.fillStyle = skin;
    context.strokeStyle = lavaDark;
    context.lineWidth = 5;
    context.beginPath();
    context.ellipse(2, headY, 36, 34, 0, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.beginPath();
    context.ellipse(26, headY + 8, 35, 18, 0.04, 0, Math.PI * 2);
    context.fill();
    context.stroke();

    context.fillStyle = horn;
    context.strokeStyle = "#5b3510";
    context.lineWidth = 3;
    for (const side of [-1, 1]) {
      context.beginPath();
      context.moveTo(side * 18, headY - 26);
      context.quadraticCurveTo(side * 50, headY - 60, side * 79, headY - 50);
      context.quadraticCurveTo(side * 48, headY - 41, side * 28, headY - 11);
      context.closePath();
      context.fill();
      context.stroke();
    }

    context.fillStyle = eye;
    for (const side of [-1, 1]) {
      const ex = side < 0 ? -6 : 18;
      context.beginPath();
      context.ellipse(ex, headY - 5, 8, 5, -side * 0.1, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#050505";
      context.beginPath();
      context.ellipse(ex + side * 1.5, headY - 5, 2, 5, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = eye;
    }

    context.strokeStyle = "#240707";
    context.lineWidth = 4;
    context.beginPath();
    context.moveTo(8, headY + 15);
    context.quadraticCurveTo(30, headY + 24, 56, headY + 13);
    context.stroke();
    context.fillStyle = "#fff0d0";
    for (const tooth of [
      { x: 20, y: headY + 18, d: 1 },
      { x: 34, y: headY + 20, d: 1 },
      { x: 22, y: headY + 8, d: -1 },
      { x: 42, y: headY + 7, d: -1 }
    ]) {
      context.beginPath();
      context.moveTo(tooth.x - 4, tooth.y);
      context.lineTo(tooth.x + 4, tooth.y);
      context.lineTo(tooth.x, tooth.y + tooth.d * 12);
      context.closePath();
      context.fill();
    }

    context.save();
    context.globalCompositeOperation = "lighter";
    context.globalAlpha = 0.7;
    context.fillStyle = "#ff8a18";
    context.beginPath();
    context.ellipse(62, headY + 10, 8 + flamePulse * 5, 4 + flamePulse * 3, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#ffd66a";
    context.beginPath();
    context.ellipse(66, headY + 10, 4 + flamePulse * 3, 2 + flamePulse * 2, 0, 0, Math.PI * 2);
    context.fill();
    context.restore();

    if (this.hasBall) {
      context.save();
      context.globalCompositeOperation = "lighter";
      context.globalAlpha = 0.25 + flamePulse * 0.18;
      context.strokeStyle = "#ff4b1f";
      context.lineWidth = 8;
      context.beginPath();
      context.arc(frontHand.x, frontHand.y, 34, 0, Math.PI * 2);
      context.stroke();
      context.strokeStyle = "#ffd36a";
      context.lineWidth = 3;
      context.beginPath();
      context.arc(frontHand.x, frontHand.y, 43, -0.6, Math.PI * 1.2);
      context.stroke();
      context.restore();
    }

    context.restore();
  }

  drawDragonFoot(context, foot) {
    context.fillStyle = "#3d0b0b";
    context.strokeStyle = "#100304";
    context.lineWidth = 3;
    context.beginPath();
    context.ellipse(foot.x + 5, foot.y + 3, 19, 8, 0.06, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.fillStyle = "#050505";
    for (const offset of [-9, 2, 13]) {
      context.beginPath();
      context.moveTo(foot.x + offset, foot.y + 7);
      context.lineTo(foot.x + offset + 8, foot.y + 7);
      context.lineTo(foot.x + offset + 4, foot.y + 17);
      context.closePath();
      context.fill();
    }
  }

  drawDragonClaw(context, hand, side) {
    context.fillStyle = "#050505";
    for (let i = 0; i < 5; i += 1) {
      const spread = (i - 2) * 4.5;
      context.beginPath();
      context.moveTo(hand.x + side * 2, hand.y + spread);
      context.lineTo(hand.x + side * 15, hand.y + spread + 2);
      context.lineTo(hand.x + side * 5, hand.y + spread + 7);
      context.closePath();
      context.fill();
    }
  }

  getRobotManufacturingNumber() {
    if (this.uniformEmblem === "robotCaptain") return "00";
    const numbers = {
      "ゼロ": "00",
      "ボルト": "01",
      "ギア": "02",
      "ピストン": "03",
      "センサー": "04",
      "レーダー": "05",
      "コイル": "06",
      "ビット": "07"
    };
    return numbers[this.name] || "99";
  }

  drawRobotCharacter(context, scale, drawY, motionTime, config, mood) {
    const captain = this.uniformEmblem === "robotCaptain";
    const visualTurning = this.robotVisualTurnTimer > 0;
    const moving = Math.hypot(this.vx, this.vy) > 15 && !visualTurning;
    const cadence = this.isDashing ? 34 : 92;
    const stepIndex = Math.floor(motionTime / cadence) % 4;
    const stepPattern = [-1, -0.25, 1, 0.25];
    const stride = moving ? stepPattern[stepIndex] * (this.isDashing ? 18 : 11) : 0;
    const crouch = this.dodgeType === "duck" && this.dodgeTimer > 0;
    const damaged = this.state === "damaged";
    const down = this.state === "down" || this.defeated;
    const lowHp = this.hp / Math.max(1, this.maxHp) <= ROBOT_OVERDRIVE_CONFIG.hpRatio;
    const overdrive = this.isRobotOverdrive();
    const eyeOn = !lowHp || Math.floor(motionTime / 130) % 2 === 0;
    const throwWindup = this.state === "throwing" && this.throwPhase === "windup";
    const throwRelease = this.state === "throwing" && this.throwPhase === "release";
    const servoAiming = throwWindup && this.throwTimer <= 0.42;
    const catching = this.catchTimer > 0 || this.catchSuccessTimer > 0;
    const catchSuccess = this.catchSuccessTimer > 0;
    const idle = this.state === "idle" || this.state === "holding";
    const dodgeProgress = crouch ? 1 - Math.min(1, this.dodgeTimer / 0.36) : 0;
    const upperShiftX = crouch
      ? this.robotDodgeDirection * Math.sin(dodgeProgress * Math.PI) * 30
      : 0;
    const upperShiftY = crouch ? 13 : 0;
    const rootY = crouch ? 29 : Math.abs(stride) * 0.16;
    const hipY = -34 + rootY;
    const shoulderY = -82 + rootY;
    const headY = -126 + rootY + (crouch ? 16 : 0);
    const bodyY = -66 + rootY;
    let frontHand = { x: 42 + stride * 0.45, y: -40 + rootY };
    let backHand = { x: -42 - stride * 0.45, y: -40 + rootY };

    if (throwWindup) {
      frontHand = { x: -68, y: -132 + rootY };
      backHand = { x: 48, y: -42 + rootY };
    } else if (throwRelease) {
      const releaseProgress = 1 - Math.max(0, Math.min(1, this.throwTimer / 0.26));
      const armExtension = Math.sin(releaseProgress * Math.PI) * 48;
      frontHand = { x: 76 + armExtension, y: -70 + rootY };
      backHand = { x: -48, y: -38 + rootY };
    } else if (catching) {
      frontHand = catchSuccess
        ? { x: 13, y: bodyY - 5 }
        : { x: 22, y: -137 + rootY };
      backHand = catchSuccess
        ? { x: -13, y: bodyY - 5 }
        : { x: -22, y: -137 + rootY };
    } else if (crouch) {
      frontHand = { x: 24, y: -25 + rootY };
      backHand = { x: -24, y: -25 + rootY };
    }

    context.save();
    context.translate(this.x, drawY);
    const bodyDirection = this.robotBodyDirection || this.visualDirection;
    const verticalView = bodyDirection === "up" || bodyDirection === "down";
    const bodyFacing = bodyDirection === "left" ? -1 : bodyDirection === "right" ? 1 : this.facing;
    context.scale(scale * (verticalView ? 0.94 : bodyFacing), scale);
    if (down) {
      context.rotate(-0.92);
      context.scale(1.08, 0.8);
    } else if (damaged) {
      context.rotate(-0.1);
    }

    if (overdrive) {
      this.drawRobotOverdriveEffects(context, motionTime, moving, bodyY, headY);
    }
    if (captain && (throwWindup || throwRelease) && this.throwKind === "shoot") {
      this.drawRobotCaptainGearAura(context, motionTime, bodyY, headY);
    }

    if (moving && this.jumpZ <= 0) {
      context.save();
      const stepPulse = stepIndex === 0 || stepIndex === 2;
      context.globalAlpha = stepPulse ? 0.58 : 0.28;
      context.fillStyle = "#eef7f4";
      for (let index = 0; index < 3; index += 1) {
        const phase = (motionTime / cadence + index * 1.4) % 4;
        context.beginPath();
        context.arc(-17 + index * 17, 18 + phase * 4, 3 + phase * 1.5, 0, Math.PI * 2);
        context.fill();
      }
      if (stepPulse) {
        context.strokeStyle = "rgba(190, 220, 224, 0.8)";
        context.lineWidth = 3;
        context.beginPath();
        context.arc(stride < 0 ? -20 : 20, 19, 13, Math.PI, Math.PI * 2);
        context.stroke();
      }
      context.restore();
    }

    if (this.isDashing && moving && this.jumpZ <= 0) {
      context.save();
      context.globalAlpha = 0.2;
      for (let trail = 1; trail <= 3; trail += 1) {
        const trailX = -this.facing * trail * 12;
        this.drawRobotLimb(
          context,
          { x: -13 + trailX, y: hipY },
          { x: -18 - stride * 0.5 + trailX, y: -8 + rootY },
          { x: -17 - stride + trailX, y: 16 + rootY },
          10
        );
        this.drawRobotLimb(
          context,
          { x: 13 + trailX, y: hipY },
          { x: 18 + stride * 0.5 + trailX, y: -8 + rootY },
          { x: 17 + stride + trailX, y: 16 + rootY },
          10
        );
      }
      context.restore();
    }

    const footRootY = crouch ? 0 : rootY;
    const kneeY = crouch ? 10 : -8 + rootY;
    const backFoot = { x: -17 - stride, y: 16 + footRootY };
    const frontFoot = { x: 17 + stride, y: 16 + footRootY };
    this.drawRobotLimb(context, { x: -13, y: hipY }, { x: -18 - stride * 0.5, y: kneeY }, backFoot, 12);
    this.drawRobotLimb(context, { x: 13, y: hipY }, { x: 18 + stride * 0.5, y: kneeY }, frontFoot, 13);
    this.drawRobotFoot(context, backFoot);
    this.drawRobotFoot(context, frontFoot);

    context.save();
    context.translate(upperShiftX, upperShiftY);
    if (mood === "catch" && this.hasBall) {
      context.translate(0, hipY);
      context.rotate(.29);
      context.translate(0, -hipY);
    }
    if (visualTurning) {
      const turnProgress = 1 - Math.max(0, Math.min(1, this.robotVisualTurnTimer / 0.1));
      context.scale(1 - Math.sin(turnProgress * Math.PI) * 0.28, 1);
    }

    if (captain) {
      this.drawRobotCaptainBoosters(context, motionTime, bodyY, rootY);
      context.fillStyle = "#b9272f";
      context.strokeStyle = "#68141a";
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(-25, shoulderY + 3);
      context.lineTo(-48, -12 + rootY);
      context.lineTo(-12, -24 + rootY);
      context.closePath();
      context.fill();
      context.stroke();
    }

    const shoulderSpread = captain ? 32 : 25;
    this.drawRobotLimb(context, { x: -shoulderSpread, y: shoulderY }, { x: -39, y: -62 + rootY }, backHand, captain ? 13 : 10);

    context.fillStyle = CharacterArt.ramp(context, -32, bodyY - 37, 32, bodyY + 37, "#657eab", "#f5fcff", "#91b3cc", "#f4fcff", "#425a74");
    context.strokeStyle = "#22324a";
    context.lineWidth = 4;
    this.roundRect(context, -32, bodyY - 38, 64, 76, 18);
    context.fill();
    context.stroke();
    const serial = this.getRobotManufacturingNumber();
    CharacterArt.robotPanel(context, bodyY, serial, false);
    if (captain) {
      context.save();
      context.strokeStyle = "#f1c33d";
      context.shadowColor = "#f1c33d";
      context.shadowBlur = 8;
      context.lineWidth = 4;
      this.roundRect(context, -24, bodyY - 19, 48, 39, 7);
      context.stroke();
      context.restore();
    }

    const clockStopGlow = this.clockStopAnticipation && this.uniformEmblem === "robotCaptain";
    context.fillStyle = clockStopGlow ? "#6d1018" : "#263139";
    this.roundRect(context, -20, bodyY - 15, 40, 31, 5);
    context.fill();
    context.strokeStyle = clockStopGlow ? "#ff4356" : "#55f0dd";
    context.lineWidth = 2;
    context.shadowColor = clockStopGlow ? "#ff243c" : "transparent";
    context.shadowBlur = clockStopGlow ? 18 : 0;
    context.stroke();
    context.shadowBlur = 0;
    context.fillStyle = clockStopGlow ? "#fff1f1" : "#dffefa";
    context.font = "bold 18px Consolas, monospace";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.save();
    if (idle && Math.floor(motionTime / 420) % 2 === 1) {
      context.globalAlpha = 0.48;
    }
    if (!verticalView && bodyFacing < 0) context.scale(-1, 1);
    context.fillText(serial, 0, bodyY + 1);
    context.restore();

    this.drawRobotLimb(context, { x: shoulderSpread, y: shoulderY }, { x: 39, y: -62 + rootY }, frontHand, captain ? 14 : 11);

    if (throwWindup || throwRelease) {
      const servoStep = Math.floor(motionTime / 55) % 4;
      context.save();
      context.strokeStyle = throwRelease ? "#fff27a" : "#58f3df";
      context.lineWidth = 3;
      for (let ring = 0; ring < 3; ring += 1) {
        context.beginPath();
        context.arc(25, shoulderY, 14 + ring * 5, -1.8 + servoStep * 0.28, 0.3 + servoStep * 0.28);
        context.stroke();
      }
      context.restore();
    }

    if (catching) {
      const magnetY = catchSuccess ? bodyY - 5 : -137 + rootY;
      const magnetPulse = 1 + Math.sin(motionTime / 55) * 0.12;
      context.save();
      context.strokeStyle = catchSuccess ? "#e8fffb" : "#4df5dc";
      context.shadowColor = "#42f4dc";
      context.shadowBlur = 15;
      context.lineWidth = 4;
      for (let ring = 0; ring < 3; ring += 1) {
        context.beginPath();
        context.ellipse(0, magnetY, (30 + ring * 12) * magnetPulse, 13 + ring * 5, 0, 0, Math.PI * 2);
        context.stroke();
      }
      context.restore();
    }

    if (this.robotCatchMissTimer > 0) {
      const missRatio = this.robotCatchMissTimer / 0.18;
      context.save();
      context.globalCompositeOperation = "lighter";
      for (let spark = 0; spark < 7; spark += 1) {
        const angle = spark * Math.PI * 2 / 7;
        context.strokeStyle = spark % 2 === 0 ? "#66ffe8" : "#ffe56a";
        context.lineWidth = 3;
        context.beginPath();
        context.moveTo(Math.cos(angle) * 34, -116 + Math.sin(angle) * 15);
        context.lineTo(Math.cos(angle) * (46 + missRatio * 18), -116 + Math.sin(angle) * (24 + missRatio * 12));
        context.stroke();
      }
      context.restore();
    }

    const directionVectors = {
      left: { x: -1, y: 0 },
      right: { x: 1, y: 0 },
      up: { x: 0, y: -1 },
      down: { x: 0, y: 1 }
    };
    const bodyVector = directionVectors[bodyDirection] || directionVectors.right;
    const headVector = directionVectors[this.robotHeadDirection] || bodyVector;
    const idleScan = idle && !visualTurning ? Math.sin(motionTime / 330) * 7 : 0;
    const headShiftX = (headVector.x - bodyVector.x) * 8 + idleScan;
    const headShiftY = (headVector.y - bodyVector.y) * 4;
    context.save();
    context.translate(headShiftX, headShiftY);
    context.fillStyle = CharacterArt.ramp(context, -23, headY - 29, 10, headY + 33, "#86a6cb", "#faffff", "#b2d2e6", "#56789a", "#dceffd");
    context.strokeStyle = "#21304a";
    context.lineWidth = 4;
    this.roundRect(context, -36, headY - 29, 72, 58, 23);
    context.fill();
    context.stroke();
    CharacterArt.robotPanel(context, headY, serial, true);

    CharacterArt.sensor(context, headY, motionTime, mood, eyeOn, lowHp || clockStopGlow);

    if (servoAiming) {
      const aimPulse = 0.45 + Math.sin(motionTime / 35) * 0.2;
      context.save();
      context.globalAlpha = aimPulse;
      context.strokeStyle = "#5dffea";
      context.shadowColor = "#4cf9e2";
      context.shadowBlur = 10;
      context.lineWidth = 2;
      context.setLineDash([12, 8]);
      context.beginPath();
      context.moveTo(22, headY);
      context.lineTo(172, headY);
      context.stroke();
      context.setLineDash([]);
      context.restore();
    }

    context.strokeStyle = captain ? "#9d7411" : "#56636b";
    context.lineWidth = captain ? 7 : 5;
    context.beginPath();
    context.moveTo(0, headY - 29);
    context.lineTo(0, headY - (captain ? 56 : 48));
    context.stroke();
    context.fillStyle = captain ? "#f1c33d" : "#829099";
    context.strokeStyle = captain ? "#9d7411" : "#46525a";
    context.lineWidth = 3;
    context.beginPath();
    context.arc(0, headY - (captain ? 62 : 52), captain ? 12 : 7, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    if (captain) {
      context.fillStyle = "#fff2a5";
      context.beginPath();
      context.arc(0, headY - 62, 5, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = "#9d7411";
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(-19, headY - 40);
      context.lineTo(-29, headY - 55);
      context.moveTo(19, headY - 40);
      context.lineTo(29, headY - 55);
      context.stroke();
      context.fillStyle = "#f1c33d";
      context.beginPath();
      context.arc(-31, headY - 58, 5, 0, Math.PI * 2);
      context.arc(31, headY - 58, 5, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();

    if (idle) {
      const ventPhase = (motionTime % 2800) / 2800;
      if (ventPhase > 0.72) {
        context.save();
        context.globalAlpha = Math.sin((ventPhase - 0.72) / 0.28 * Math.PI) * 0.55;
        context.fillStyle = "#e9f2f1";
        for (let puff = 0; puff < 3; puff += 1) {
          context.beginPath();
          context.arc(-38 - puff * 11, bodyY - 3 - puff * 7, 7 + puff * 3, 0, Math.PI * 2);
          context.fill();
        }
        context.restore();
      }
    }

    context.restore();

    if (damaged) {
      context.save();
      context.globalCompositeOperation = "lighter";
      for (let index = 0; index < 8; index += 1) {
        const angle = index * Math.PI * 2 / 8 + motionTime / 180;
        context.strokeStyle = index % 2 === 0 ? "#fff06a" : "#ff7b2f";
        context.lineWidth = 4;
        context.beginPath();
        context.moveTo(Math.cos(angle) * 24, bodyY + Math.sin(angle) * 28);
        context.lineTo(Math.cos(angle) * 58, bodyY + Math.sin(angle) * 58);
        context.stroke();
      }
      context.globalCompositeOperation = "source-over";
      context.globalAlpha = 0.42;
      context.fillStyle = "#4a5156";
      context.beginPath();
      context.arc(22, headY - 43, 15, 0, Math.PI * 2);
      context.arc(35, headY - 58, 11, 0, Math.PI * 2);
      context.fill();
      context.restore();
    }
    context.restore();
  }

  drawRobotCaptainGearAura(context, motionTime, bodyY, headY) {
    context.save();
    context.globalCompositeOperation = "lighter";
    const pulse = 0.55 + Math.sin(motionTime / 95) * 0.18;
    const gears = [
      { x: -46, y: bodyY - 18, r: 30, spin: 1 },
      { x: 47, y: bodyY - 22, r: 25, spin: -1 },
      { x: 0, y: headY + 4, r: 38, spin: -1 }
    ];
    for (const gear of gears) {
      context.save();
      context.translate(gear.x, gear.y);
      context.rotate(motionTime / 360 * gear.spin);
      context.globalAlpha = pulse * 0.35;
      context.strokeStyle = "#f1c33d";
      context.lineWidth = 4;
      context.beginPath();
      context.arc(0, 0, gear.r, 0, Math.PI * 2);
      context.stroke();
      context.lineWidth = 3;
      for (let tooth = 0; tooth < 12; tooth += 1) {
        const angle = tooth * Math.PI * 2 / 12;
        context.beginPath();
        context.moveTo(Math.cos(angle) * (gear.r - 2), Math.sin(angle) * (gear.r - 2));
        context.lineTo(Math.cos(angle) * (gear.r + 8), Math.sin(angle) * (gear.r + 8));
        context.stroke();
      }
      context.beginPath();
      context.arc(0, 0, gear.r * 0.42, 0, Math.PI * 2);
      context.stroke();
      context.restore();
    }
    context.restore();
  }

  drawRobotCaptainBoosters(context, motionTime, bodyY, rootY) {
    context.save();
    const flame = 0.5 + Math.sin(motionTime / 70) * 0.18;
    for (const side of [-1, 1]) {
      const x = side * 37;
      const y = bodyY + 8;
      context.fillStyle = "#394850";
      context.strokeStyle = "#1f2a30";
      context.lineWidth = 3;
      this.roundRect(context, x - 9, y - 22, 18, 48, 7);
      context.fill();
      context.stroke();
      context.fillStyle = "#6b7b83";
      this.roundRect(context, x - 5, y - 12, 10, 24, 4);
      context.fill();
      context.save();
      context.globalCompositeOperation = "lighter";
      context.globalAlpha = 0.3 + flame * 0.28;
      context.fillStyle = side < 0 ? "#55f0dd" : "#f1c33d";
      context.beginPath();
      context.moveTo(x - 7, y + 25);
      context.quadraticCurveTo(x, y + 48 + flame * 10, x + 7, y + 25);
      context.closePath();
      context.fill();
      context.restore();
    }
    context.restore();
  }

  drawRobotOverdriveEffects(context, motionTime, moving, bodyY, headY) {
    context.save();
    context.globalCompositeOperation = "lighter";

    if (moving) {
      const speed = Math.hypot(this.vx, this.vy) || 1;
      const trailX = -this.vx / speed;
      const trailY = -this.vy / speed * 0.35;
      for (let trail = 3; trail >= 1; trail -= 1) {
        context.save();
        context.translate(trailX * trail * 15, trailY * trail * 15);
        context.globalAlpha = 0.05 + (4 - trail) * 0.035;
        context.fillStyle = "#ff283f";
        this.roundRect(context, -29, bodyY - 35, 58, 70, 17);
        context.fill();
        context.beginPath();
        context.arc(0, headY, 32, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }
    }

    const pulse = 0.55 + Math.sin(motionTime / 55) * 0.2;
    for (let spark = 0; spark < 7; spark += 1) {
      const angle = spark * Math.PI * 2 / 7 + motionTime / 210;
      const inner = 36 + (spark % 2) * 9;
      const outer = inner + 13 + pulse * 8;
      context.globalAlpha = 0.48 + (spark % 3) * 0.13;
      context.strokeStyle = spark % 2 === 0 ? "#fff07a" : "#ff3d31";
      context.lineWidth = spark % 2 === 0 ? 3 : 4;
      context.beginPath();
      context.moveTo(Math.cos(angle) * inner, bodyY + Math.sin(angle) * inner * 0.85);
      context.lineTo(Math.cos(angle) * outer, bodyY + Math.sin(angle) * outer * 0.85);
      context.stroke();
    }

    const steamPhase = (motionTime % 520) / 520;
    for (let side = -1; side <= 1; side += 2) {
      for (let puff = 0; puff < 3; puff += 1) {
        const phase = (steamPhase + puff * 0.23) % 1;
        context.globalAlpha = (1 - phase) * 0.38;
        context.fillStyle = puff % 2 === 0 ? "#ffd7d7" : "#f3f6f6";
        context.beginPath();
        context.arc(
          side * (34 + phase * 22),
          bodyY - 25 - phase * 38,
          5 + phase * 7,
          0,
          Math.PI * 2
        );
        context.fill();
      }
    }
    context.restore();
  }

  drawRobotLimb(context, start, joint, end, width) {
    context.lineCap = "round";
    context.lineJoin = "round";
    context.strokeStyle = "#1f262b";
    context.lineWidth = width + 7;
    context.beginPath();
    context.moveTo(start.x, start.y);
    context.lineTo(joint.x, joint.y);
    context.lineTo(end.x, end.y);
    context.stroke();
    context.strokeStyle = CharacterArt.ramp(context, start.x, start.y, end.x, end.y, "#deeef5", "#68839b", "#e0efff", "#677694");
    context.lineWidth = width;
    context.stroke();
    for (const point of [start, joint, end]) {
      context.fillStyle = "#151c35";
      context.beginPath();
      context.arc(point.x, point.y, width * 0.58, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#8393b5";
      context.beginPath();
      context.arc(point.x - 1, point.y - 1, width * 0.31, 0, Math.PI * 2);
      context.fill();
    }
  }

  drawRobotFoot(context, point) {
    context.fillStyle = CharacterArt.ramp(context, 0, point.y - 5, 0, point.y + 7, "#d9e6ff", "#8496b5", "#24334e");
    context.strokeStyle = "#1f2845";
    context.lineWidth = 3;
    this.roundRect(context, point.x - 13, point.y - 5, 26, 12, 5);
    context.fill();
    context.stroke();
  }

  drawUsaSleeveCuff(context, points, armWidth) {
    const shoulder = points[0];
    const elbow = points[1];
    const dx = elbow.x - shoulder.x;
    const dy = elbow.y - shoulder.y;
    const length = Math.hypot(dx, dy) || 1;
    const centerX = shoulder.x + dx * 0.3;
    const centerY = shoulder.y + dy * 0.3;
    const normalX = -dy / length;
    const normalY = dx / length;
    const halfWidth = armWidth * 0.62;
    context.strokeStyle = "#d92525";
    context.lineWidth = 5;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(centerX - normalX * halfWidth, centerY - normalY * halfWidth);
    context.lineTo(centerX + normalX * halfWidth, centerY + normalY * halfWidth);
    context.stroke();
  }

  drawMageHat(context, x, y, colors) {
    context.save();
    context.translate(x, y + 7);
    context.scale(0.8, 0.8);
    CharacterArt.mageHat(context, colors.suit);
    context.restore();
  }

  drawModelLimb(context, points, color, width) {
    context.lineCap = "round";
    context.lineJoin = "round";
    CharacterArt.limb(context, points, color, width);
  }

  drawModelFoot(context, foot, color) {
    CharacterArt.foot(context, foot, color, false);
  }

  drawHeldBall(context, scale) {
    const ballScale = scale / this.getCharacterVisualScale();
    const floatOffset = this.isAlienStyle() ? this.getAlienFloatOffset() * scale : 0;
    let bx = this.x + this.facing * 34 * scale;
    let by = this.y - this.jumpZ - 48 * scale - floatOffset;
    if (this.isBravesStyle()) {
      const grip = BravesArt.grip(this);
      bx = this.x + this.facing * grip.x * scale;
      by = this.y - this.jumpZ + grip.y * scale;
    } else if (this.state === "throwing" && this.throwPhase === "windup") {
      bx = this.x - this.facing * (this.throwKind === "shoot" ? 62 : 44) * scale;
      by = this.y - this.jumpZ - (this.throwKind === "shoot" ? 126 : 92) * scale - floatOffset;
    } else if (this.state === "catching" || this.catchSuccessTimer > 0) {
      bx = this.x;
      by = this.y - this.jumpZ - (this.catchSuccessTimer > 0 ? 108 : 130) * scale - floatOffset;
    }
    if (this.isDemonStyle()) {
      context.save();
      context.globalAlpha = 0.18 + Math.sin(performance.now() / 140) * 0.05;
      context.strokeStyle = "#3a0b54";
      context.lineWidth = 9 * ballScale;
      context.beginPath();
      context.arc(bx, by, 34 * ballScale, 0, Math.PI * 2);
      context.stroke();
      context.strokeStyle = "#9b2cff";
      context.lineWidth = 3 * ballScale;
      context.beginPath();
      context.arc(bx, by, 43 * ballScale, -0.4, Math.PI * 1.25);
      context.stroke();
      context.restore();
    }
    const radius = 24 * ballScale;
    if (this.isLavaGolemStyle()) {
      const pulse = 0.72 + Math.sin(performance.now() / 70) * 0.28;
      context.save();
      context.globalCompositeOperation = "lighter";
      context.globalAlpha = 0.32 + pulse * 0.22;
      context.strokeStyle = "#ff4b1f";
      context.lineWidth = 11 * ballScale;
      context.beginPath();
      context.arc(bx, by, radius * 1.36, 0, Math.PI * 2);
      context.stroke();
      context.strokeStyle = "#ffd36a";
      context.lineWidth = 3 * ballScale;
      context.beginPath();
      context.arc(bx, by, radius * 1.7, -0.8, Math.PI * 1.1);
      context.stroke();
      context.restore();
    }
    ShotArt.ball(context, bx, by, radius, 0, this.isLavaGolemStyle() ? "meteorCrash" : "normal");
  }

  drawCatchPose(context, config) {
    // Catch area is still used for gameplay, but no longer shown during play.
  }

  drawControlMarker(context) {
    const top = this.getVisualTop();
    context.fillStyle = "#d32f2f";
    context.beginPath();
    context.moveTo(this.x, top - 18);
    context.lineTo(this.x - 16, top - 43);
    context.lineTo(this.x + 16, top - 43);
    context.closePath();
    context.fill();
    context.fillRect(this.x - 6, top - 65, 12, 24);
  }

  drawPassMarker(context) {
    const y = this.getVisualTop() - 32;
    context.save();
    context.fillStyle = "#fff4a8";
    context.strokeStyle = "#263241";
    context.lineWidth = 4;
    context.beginPath();
    context.arc(this.x, y, 18, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.fillStyle = "#263241";
    context.font = "bold 23px Meiryo, sans-serif";
    context.textAlign = "center";
    context.fillText("P", this.x, y + 8);
    context.restore();
  }

  drawShootMarker(context) {
    const y = this.getVisualTop() - 68;
    const phase = performance.now() / 120;
    const pulse = 0.5 + Math.sin(phase) * 0.5;
    context.save();
    context.globalCompositeOperation = "lighter";
    context.globalAlpha = 0.3 + pulse * 0.28;
    context.strokeStyle = "#ff304a";
    context.lineWidth = 8;
    context.beginPath();
    context.ellipse(this.x, this.y - this.jumpZ - 48, 58 + pulse * 12, 78 + pulse * 16, 0, 0, Math.PI * 2);
    context.stroke();
    context.globalCompositeOperation = "source-over";
    context.globalAlpha = 1;
    context.fillStyle = "#ffef62";
    context.strokeStyle = "#8e1712";
    context.lineWidth = 5;
    context.beginPath();
    context.arc(this.x, y, 22 + pulse * 3, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.fillStyle = "#8e1712";
    context.font = "bold 29px Meiryo, sans-serif";
    context.textAlign = "center";
    context.fillText("!", this.x, y + 10);
    context.restore();
  }

  drawStatusBars(context) {
    const arkmaLord = this.uniformEmblem === "arkmaLord";
    const width = arkmaLord ? 86 : 58;
    const y = this.getVisualTop() - (arkmaLord ? 76 : this.isDemonStyle() ? 46 : 10);

    if (this.role === "inner") {
      const hpRatio = Math.max(0, this.hp / this.maxHp);
      const x = this.x - width / 2;
      const remaining = (width - 4) * hpRatio;
      context.save();
      context.fillStyle = "#0b142b";
      this.roundRect(context, x, y, width, 10, 3);
      context.fill();
      context.fillStyle = this.team === "left" ? "#4edbff" : "#ff6847";
      context.fillRect(x + 2, y + 2, remaining, 6);
      context.fillStyle = "rgba(255,255,255,0.7)";
      context.fillRect(x + 2, y + 2, remaining, 2);
      context.restore();
    }
  }

  getVisualTop() {
    const ducking = this.dodgeType === "duck" && this.dodgeTimer > 0;
    const visualHeight = ducking ? 105 : 158;
    return this.y - this.jumpZ - visualHeight * (this.lastDrawScale || 1);
  }

  drawDebug(context, config) {
    const hit = this.getHitBox();
    context.strokeStyle = "rgba(0,255,80,0.7)";
    context.lineWidth = 2;
    context.strokeRect(hit.x, hit.y, hit.w, hit.h);

    const box = this.getCatchBox(config);
    context.strokeStyle = "rgba(0,180,255,0.55)";
    context.strokeRect(box.x, box.y, box.w, box.h);
  }

  roundRect(context, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    context.beginPath();
    context.moveTo(x + radius, y);
    context.lineTo(x + w - radius, y);
    context.quadraticCurveTo(x + w, y, x + w, y + radius);
    context.lineTo(x + w, y + h - radius);
    context.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    context.lineTo(x + radius, y + h);
    context.quadraticCurveTo(x, y + h, x, y + h - radius);
    context.lineTo(x, y + radius);
    context.quadraticCurveTo(x, y, x + radius, y);
  }
}
