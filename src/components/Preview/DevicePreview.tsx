import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Tablet, Smartphone } from 'lucide-react';
import { DeviceType } from '../../types';
import { useAuth } from '../../hooks/useAuth';
import { firestoreService } from '../../services/firestoreService';

interface DevicePreviewProps {
  url: string;
}

const deviceConfigs = {
  desktop: {
    width: '100%',
    height: '600px',
    icon: Monitor,
    label: 'Desktop'
  },
  tablet: {
    width: '768px',
    height: '600px',
    icon: Tablet,
    label: 'Tablet'
  },
  mobile: {
    width: '375px',
    height: '600px',
    icon: Smartphone,
    label: 'Mobile'
  }
};

export function DevicePreview({ url }: DevicePreviewProps) {
  const [selectedDevice, setSelectedDevice] = useState<DeviceType>('desktop');
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    // Load saved device preference
    const loadDevicePreference = async () => {
      if (user) {
        const savedDevice = await firestoreService.getDevicePreference(user.uid);
        if (savedDevice) {
          setSelectedDevice(savedDevice);
        }
      }
    };

    loadDevicePreference();
  }, [user]);

  const handleDeviceChange = async (device: DeviceType) => {
    setSelectedDevice(device);
    setLoading(true);
    
    // Save preference to Firebase
    if (user) {
      await firestoreService.saveDevicePreference(user.uid, device);
    }
  };

  const config = deviceConfigs[selectedDevice];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Website Preview</h3>
        
        {/* Device Toggle */}
        <div className="flex bg-gray-100 rounded-lg p-1">
          {Object.entries(deviceConfigs).map(([device, deviceConfig]) => {
            const IconComponent = deviceConfig.icon;
            const isSelected = selectedDevice === device;
            
            return (
              <button
                key={device}
                onClick={() => handleDeviceChange(device as DeviceType)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-200 ${
                  isSelected 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                }`}
              >
                <IconComponent className="h-4 w-4" />
                <span className="font-medium">{deviceConfig.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Preview Container */}
      <div className="relative bg-gray-100 rounded-lg p-4 overflow-hidden">
        <div className="flex justify-center">
          <motion.div
            key={selectedDevice}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="relative bg-white rounded-lg shadow-lg overflow-hidden"
            style={{ 
              width: config.width,
              maxWidth: '100%',
              height: config.height
            }}
          >
            {loading && (
              <div className="absolute inset-0 bg-white flex items-center justify-center z-10">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                  <p className="text-sm text-gray-600">Loading preview...</p>
                </div>
              </div>
            )}
            
            <iframe
              src={url}
              className="w-full h-full border-0"
              title={`${config.label} preview of ${url}`}
              onLoad={() => setLoading(false)}
              sandbox="allow-scripts allow-same-origin"
            />
          </motion.div>
        </div>
        
        {/* Device Info */}
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Viewing in {config.label} mode
            {selectedDevice !== 'desktop' && (
              <span className="ml-2 text-blue-600 font-medium">
                ({config.width} width)
              </span>
            )}
          </p>
        </div>
      </div>
    </motion.div>
  );
}