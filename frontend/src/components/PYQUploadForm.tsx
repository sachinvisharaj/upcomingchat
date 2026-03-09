import { useState } from 'react';
import { useUploadPYQ } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, FileText, Loader2 } from 'lucide-react';
import { ExternalBlob } from '../backend';
import { toast } from 'sonner';

export default function PYQUploadForm() {
  const uploadPYQMutation = useUploadPYQ();
  const [year, setYear] = useState('');
  const [subject, setSubject] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        toast.error('Please select a PDF file');
        return;
      }
      if (selectedFile.size > 50 * 1024 * 1024) {
        toast.error('File size must be less than 50MB');
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!year || !subject || !file) {
      toast.error('Please fill all fields and select a PDF file');
      return;
    }

    const yearNum = parseInt(year);
    if (isNaN(yearNum) || yearNum < 2000 || yearNum > new Date().getFullYear()) {
      toast.error('Please enter a valid year');
      return;
    }

    try {
      const arrayBuffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      
      const externalBlob = ExternalBlob.fromBytes(uint8Array).withUploadProgress((percentage) => {
        setUploadProgress(percentage);
      });

      await uploadPYQMutation.mutateAsync({
        year: BigInt(yearNum),
        subject: subject.trim(),
        file: externalBlob,
        fileSize: BigInt(file.size),
      });

      // Reset form
      setYear('');
      setSubject('');
      setFile(null);
      setUploadProgress(0);
      
      // Reset file input
      const fileInput = document.getElementById('pyq-file-input') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
    } catch (error: any) {
      console.error('Upload failed:', error);
      toast.error(`Upload failed: ${error.message}`);
    }
  };

  return (
    <Card className="metallic-edge bg-navy-dark/90 border-bronze/30">
      <CardHeader>
        <CardTitle className="text-2xl text-gold flex items-center gap-2">
          <Upload className="h-6 w-6" />
          Upload New PYQ
        </CardTitle>
        <CardDescription className="text-bronze-light">
          Upload NDA past year question papers for aspirants
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="year" className="text-bronze-light">
                Year
              </Label>
              <Input
                id="year"
                type="number"
                placeholder="e.g., 2023"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                min="2000"
                max={new Date().getFullYear()}
                className="bg-navy-light/50 border-bronze/30 text-bronze-light"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject" className="text-bronze-light">
                Subject
              </Label>
              <Input
                id="subject"
                type="text"
                placeholder="e.g., Mathematics, GAT"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="bg-navy-light/50 border-bronze/30 text-bronze-light"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="pyq-file-input" className="text-bronze-light">
              PDF File (Max 50MB)
            </Label>
            <div className="flex items-center gap-4">
              <Input
                id="pyq-file-input"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="bg-navy-light/50 border-bronze/30 text-bronze-light file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-bronze/20 file:text-gold hover:file:bg-bronze/30"
              />
              {file && (
                <div className="flex items-center gap-2 text-bronze-light">
                  <FileText className="h-4 w-4" />
                  <span className="text-sm">{file.name}</span>
                </div>
              )}
            </div>
          </div>

          {uploadProgress > 0 && uploadProgress < 100 && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-bronze-light">
                <span>Uploading...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full bg-navy-light/50 rounded-full h-2">
                <div
                  className="bg-gold h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          <Button
            type="submit"
            disabled={uploadPYQMutation.isPending || !year || !subject || !file}
            className="w-full metallic-button text-white"
          >
            {uploadPYQMutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="h-4 w-4 mr-2" />
                Upload PYQ
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
