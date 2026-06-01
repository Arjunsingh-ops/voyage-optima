import { useState } from 'react';
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Globe,
  Palette,
  Shield,
  Database,
  Map,
  Ship,
  Save,
  Moon,
  Sun,
  Monitor,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';

const tabs = [
  { id: 'general', label: 'General', icon: SettingsIcon },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'map', label: 'Map Preferences', icon: Map },
  { id: 'fleet', label: 'Fleet Settings', icon: Ship },
];

function SettingRow({ label, description, children }) {
  return (
    <div className="flex items-center justify-between border-b border-navy-700/20 py-5 last:border-0">
      <div>
        <p className="text-sm font-medium text-navy-100">{label}</p>
        {description && <p className="mt-0.5 text-xs text-navy-400">{description}</p>}
      </div>
      <div>{children}</div>
    </div>
  );
}

function Toggle({ enabled, onChange }) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        enabled ? 'bg-sea-500' : 'bg-navy-700'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({
    darkMode: true,
    autoRefresh: true,
    weatherAlerts: true,
    emailNotifications: true,
    pushNotifications: false,
    soundAlerts: true,
    units: 'nautical',
    timezone: 'UTC',
    language: 'en',
    mapStyle: 'dark',
    showECA: true,
    showWeather: true,
    defaultSpeed: '13.2',
    defaultDraft: '12.5',
  });

  const updateSetting = (key, value) =>
    setSettings((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="mx-auto max-w-5xl space-y-6 animate-fade-in">
      <PageHeader
        title="Settings"
        subtitle="Configure your platform preferences"
      >
        <button className="btn-primary">
          <Save size={16} />
          Save Changes
        </button>
      </PageHeader>

      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-52 shrink-0">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`sidebar-link w-full ${activeTab === tab.id ? 'active' : ''}`}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="glass-card flex-1 p-6">
          {activeTab === 'general' && (
            <div>
              <h3 className="mb-1 text-lg font-bold text-navy-100">General Settings</h3>
              <p className="mb-6 text-sm text-navy-400">Manage your application preferences</p>
              <SettingRow label="Dark Mode" description="Use dark theme across the platform">
                <Toggle
                  enabled={settings.darkMode}
                  onChange={(v) => updateSetting('darkMode', v)}
                />
              </SettingRow>
              <SettingRow label="Auto Refresh" description="Automatically refresh data every 5 minutes">
                <Toggle
                  enabled={settings.autoRefresh}
                  onChange={(v) => updateSetting('autoRefresh', v)}
                />
              </SettingRow>
              <SettingRow label="Units" description="Distance and speed measurement units">
                <select
                  className="input-field w-40"
                  value={settings.units}
                  onChange={(e) => updateSetting('units', e.target.value)}
                >
                  <option value="nautical">Nautical (NM/kts)</option>
                  <option value="metric">Metric (km/kmh)</option>
                </select>
              </SettingRow>
              <SettingRow label="Timezone" description="Default timezone for date/time display">
                <select
                  className="input-field w-40"
                  value={settings.timezone}
                  onChange={(e) => updateSetting('timezone', e.target.value)}
                >
                  <option value="UTC">UTC</option>
                  <option value="local">Local Time</option>
                  <option value="vessel">Vessel Time</option>
                </select>
              </SettingRow>
              <SettingRow label="Language" description="Interface language">
                <select
                  className="input-field w-40"
                  value={settings.language}
                  onChange={(e) => updateSetting('language', e.target.value)}
                >
                  <option value="en">English</option>
                  <option value="no">Norwegian</option>
                  <option value="gr">Greek</option>
                  <option value="jp">Japanese</option>
                </select>
              </SettingRow>
            </div>
          )}

          {activeTab === 'profile' && (
            <div>
              <h3 className="mb-1 text-lg font-bold text-navy-100">Profile</h3>
              <p className="mb-6 text-sm text-navy-400">Update your personal information</p>
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-sea-500 to-teal-500 text-xl font-bold text-white">
                  CP
                </div>
                <div>
                  <p className="text-lg font-bold text-navy-100">Capt. Petrov</p>
                  <p className="text-sm text-navy-400">Fleet Manager · cp@voyageoptima.com</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-navy-400">First Name</label>
                  <input className="input-field" defaultValue="Viktor" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-navy-400">Last Name</label>
                  <input className="input-field" defaultValue="Petrov" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-navy-400">Email</label>
                  <input className="input-field" defaultValue="cp@voyageoptima.com" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-navy-400">Role</label>
                  <input className="input-field" defaultValue="Fleet Manager" disabled />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div>
              <h3 className="mb-1 text-lg font-bold text-navy-100">Notifications</h3>
              <p className="mb-6 text-sm text-navy-400">Configure how you receive alerts and updates</p>
              <SettingRow label="Weather Alerts" description="Receive real-time weather warning notifications">
                <Toggle
                  enabled={settings.weatherAlerts}
                  onChange={(v) => updateSetting('weatherAlerts', v)}
                />
              </SettingRow>
              <SettingRow label="Email Notifications" description="Receive updates via email">
                <Toggle
                  enabled={settings.emailNotifications}
                  onChange={(v) => updateSetting('emailNotifications', v)}
                />
              </SettingRow>
              <SettingRow label="Push Notifications" description="Browser push notifications">
                <Toggle
                  enabled={settings.pushNotifications}
                  onChange={(v) => updateSetting('pushNotifications', v)}
                />
              </SettingRow>
              <SettingRow label="Sound Alerts" description="Play sound for critical alerts">
                <Toggle
                  enabled={settings.soundAlerts}
                  onChange={(v) => updateSetting('soundAlerts', v)}
                />
              </SettingRow>
            </div>
          )}

          {activeTab === 'map' && (
            <div>
              <h3 className="mb-1 text-lg font-bold text-navy-100">Map Preferences</h3>
              <p className="mb-6 text-sm text-navy-400">Customize map display and default layers</p>
              <SettingRow label="Map Style" description="Default map rendering style">
                <select
                  className="input-field w-40"
                  value={settings.mapStyle}
                  onChange={(e) => updateSetting('mapStyle', e.target.value)}
                >
                  <option value="dark">Dark Maritime</option>
                  <option value="satellite">Satellite</option>
                  <option value="nautical">Nautical Chart</option>
                </select>
              </SettingRow>
              <SettingRow label="Show ECA Zones" description="Display Emission Control Areas on map">
                <Toggle
                  enabled={settings.showECA}
                  onChange={(v) => updateSetting('showECA', v)}
                />
              </SettingRow>
              <SettingRow label="Show Weather Overlays" description="Display weather zones by default">
                <Toggle
                  enabled={settings.showWeather}
                  onChange={(v) => updateSetting('showWeather', v)}
                />
              </SettingRow>
            </div>
          )}

          {activeTab === 'fleet' && (
            <div>
              <h3 className="mb-1 text-lg font-bold text-navy-100">Fleet Settings</h3>
              <p className="mb-6 text-sm text-navy-400">Default parameters for voyage planning</p>
              <SettingRow label="Default Speed (kts)" description="Default service speed for new voyages">
                <input
                  className="input-field w-28 text-center"
                  value={settings.defaultSpeed}
                  onChange={(e) => updateSetting('defaultSpeed', e.target.value)}
                />
              </SettingRow>
              <SettingRow label="Default Draft (m)" description="Default vessel draft">
                <input
                  className="input-field w-28 text-center"
                  value={settings.defaultDraft}
                  onChange={(e) => updateSetting('defaultDraft', e.target.value)}
                />
              </SettingRow>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
